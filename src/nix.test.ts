import { expect, test } from "vitest";

import { makeNixCommandArgs } from "./nix.js";

interface TestCase {
  inputs: {
    nixOptions: string[];
    flakeInputs: string[];
    commitMessage: string;
  };
  expected: string[];
}

test("Nix command arguments", () => {
  const testCases: TestCase[] = [
    {
      inputs: {
        nixOptions: ["--log-format", "raw", "--override-input", "app", "path:./release"],
        flakeInputs: [],
        commitMessage: "just testing",
      },
      expected: [
        "flake",
        "update",
        "--log-format",
        "raw",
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
        nixOptions: ["--override-input", "nixpkgs", "github:NixOS/nixpkgs/nixos-unstable"],
        flakeInputs: ["nixpkgs", "rust-overlay"],
        commitMessage: "just testing",
      },
      expected: [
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
        nixOptions: [],
        flakeInputs: [],
        commitMessage: "just testing",
      },
      expected: [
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
    const args = makeNixCommandArgs(inputs.nixOptions, inputs.flakeInputs, inputs.commitMessage);
    expect(args).toStrictEqual(expected);
  });
});
