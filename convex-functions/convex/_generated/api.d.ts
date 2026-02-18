/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as cleanup from "../cleanup.js";
import type * as computers from "../computers.js";
import type * as createUser from "../createUser.js";
import type * as crons from "../crons.js";
import type * as debugUser from "../debugUser.js";
import type * as getJobForHost from "../getJobForHost.js";
import type * as getJobOutput from "../getJobOutput.js";
import type * as heartbeat from "../heartbeat.js";
import type * as listAvailableCompute from "../listAvailableCompute.js";
import type * as login from "../login.js";
import type * as makeComputeAvailable from "../makeComputeAvailable.js";
import type * as markHostInUse from "../markHostInUse.js";
import type * as markRequestComplete from "../markRequestComplete.js";
import type * as requestSpecifiedAvailableCompute from "../requestSpecifiedAvailableCompute.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  cleanup: typeof cleanup;
  computers: typeof computers;
  createUser: typeof createUser;
  crons: typeof crons;
  debugUser: typeof debugUser;
  getJobForHost: typeof getJobForHost;
  getJobOutput: typeof getJobOutput;
  heartbeat: typeof heartbeat;
  listAvailableCompute: typeof listAvailableCompute;
  login: typeof login;
  makeComputeAvailable: typeof makeComputeAvailable;
  markHostInUse: typeof markHostInUse;
  markRequestComplete: typeof markRequestComplete;
  requestSpecifiedAvailableCompute: typeof requestSpecifiedAvailableCompute;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
