import { expect, test } from "vitest";

import { makeNixCommandArgs } from "./nix.js";

interface TestCase {
  inputs: {
    nixOptions: string[];
    flakeOptions: string[];
    flakeInputs: string[];
    commitMessage: string;
  };
  expected: string[];
}

test("Nix command arguments", () => {
  const testCases: TestCase[] = [
    {
      inputs: {
        nixOptions: ["--plugin-files", "/tmp/plugins"],
        flakeOptions: ["--override-input", "app", "path:./release"],
        flakeInputs: [],
        commitMessage: "just testing",
      },
      expected: [
        "--plugin-files",
        "/tmp/plugins",
        "flake",
        "update",
        "--override-input",
        "app",
        "path:./release",
        "--commit-lock-file",
        "--option",
        "commit-lockfile-summary",
        "just testing",
      ],
    },
    {
      inputs: {
        nixOptions: ["--option", "plugin-files", "/tmp/plugins"],
        flakeOptions: ["--override-input", "nixpkgs", "github:NixOS/nixpkgs/nixos-unstable"],
        flakeInputs: ["nixpkgs", "rust-overlay"],
        commitMessage: "just testing",
      },
      expected: [
        "--option",
        "plugin-files",
        "/tmp/plugins",
        "flake",
        "lock",
        "--override-input",
        "nixpkgs",
        "github:NixOS/nixpkgs/nixos-unstable",
        "--update-input",
        "nixpkgs",
        "--update-input",
        "rust-overlay",
        "--commit-lock-file",
        "--option",
        "commit-lockfile-summary",
        "just testing",
      ],
    },
    {
      inputs: {
        nixOptions: ["--debug"],
        flakeOptions: [],
        flakeInputs: [],
        commitMessage: "just testing",
      },
      expected: [
        "--debug",
        "flake",
        "update",
        "--commit-lock-file",
        "--option",
        "commit-lockfile-summary",
        "just testing",
      ],
    },
  ];

  testCases.forEach(({ inputs, expected }) => {
    const args = makeNixCommandArgs(
      inputs.nixOptions,
      inputs.flakeInputs,
      inputs.commitMessage,
      inputs.flakeOptions,
    );
    expect(args).toStrictEqual(expected);
  });
});
