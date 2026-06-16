/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScreenType = "dashboard" | "blackbox" | "whitebox" | "reports";

export interface TestCase {
  id: string; // e.g. TC-AUTH-001
  module: string; // e.g. Autentikasi Core
  input: string; // e.g. {"usr":"admin", "pwd":"***"}
  expected: string; // e.g. HTTP 200 OK
  actual: string; // e.g. HTTP 200 OK
  status: "Pass" | "Fail";
  timestamp: string;
}

export interface Statistics {
  total: number;
  passed: number;
  failed: number;
  pending: number;
  passRate: number; // e.g. 92
}
