import * as actionsExec from "@actions/exec";
import {
  DetSysAction,
  inputs,
  log,
  recordSpanError,
  withSpan,
} from "@determinate-systems/detsys-ts";

import { makeNixCommandArgs } from "./nix.js";

const ATTR_EXIT_CODE = "detsys.exit_code";

class UpdateFlakeLockAction extends DetSysAction {
  private commitMessage: string;
  private nixOptions: string[];
  private flakeOptions: string[];
  private flakeInputs: string[];
  private pathToFlakeDir: string | null;

  constructor() {
    super({
      name: "update-flake-lock",
      fetchStyle: "universal",
      requireNix: "fail",
    });

    this.commitMessage = inputs.getString("commit-msg");
    this.flakeInputs = inputs.getArrayOfStrings("inputs", "space");
    this.nixOptions = inputs.getArrayOfStrings("nix-options", "space");
    this.flakeOptions = inputs.getArrayOfStrings("flake-options", "space");
    this.pathToFlakeDir = inputs.getStringOrNull("path-to-flake-dir");
  }

  async main(): Promise<void> {
    await this.update();
  }

  // No post phase
  async post(): Promise<void> {}

  async update(): Promise<void> {
    return withSpan("update_flake_lock", async (span) => {
      const nixCommandArgs: string[] = makeNixCommandArgs(
        this.nixOptions,
        this.flakeInputs,
        this.commitMessage,
        this.flakeOptions,
      );

      log.debug(
        JSON.stringify({
          options: this.nixOptions,
          flakeOptions: this.flakeOptions,
          inputs: this.flakeInputs,
          message: this.commitMessage,
          args: nixCommandArgs,
        }),
      );

      const execOptions: actionsExec.ExecOptions = {
        cwd: this.pathToFlakeDir === null ? undefined : this.pathToFlakeDir,
        ignoreReturnCode: true,
        env: await this.getChildEnvironment(),
      };

      const exitCode = await actionsExec.exec("nix", nixCommandArgs, execOptions);

      span.setAttribute(ATTR_EXIT_CODE, exitCode);

      if (exitCode === 0) {
        log.info(`flake.lock file was successfully updated`);
      } else {
        // The program failed, thus the span failed. The exit code is already
        // on the span, which is all that the event carried.
        const failure = new Error(`non-zero exit code of ${exitCode} detected`);
        recordSpanError(span, failure);
        log.setFailed(failure);
      }
    });
  }
}

function main(): void {
  new UpdateFlakeLockAction().execute();
}

main();
