export const __webpack_esm_id__ = 369;
export const __webpack_esm_ids__ = [369];
export const __webpack_esm_modules__ = {

/***/ 6369
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __webpack_esm_id__: () => (/* binding */ __webpack_esm_id__),
/* harmony export */   __webpack_esm_ids__: () => (/* binding */ __webpack_esm_ids__),
/* harmony export */   __webpack_esm_modules__: () => (/* binding */ __webpack_esm_modules__)
/* harmony export */ });
const __webpack_esm_id__ = 878;
const __webpack_esm_ids__ = [878];
const __webpack_esm_modules__ = {

/***/ 31223
(__unused_webpack_module, exports, __nested_webpack_require_170__) {


/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.execFileAsync = exports.execAsync = void 0;
const child_process = __nested_webpack_require_170__(35317);
const util = __nested_webpack_require_170__(39023);
exports.execAsync = util.promisify(child_process.exec);
exports.execFileAsync = util.promisify(child_process.execFile);
//# sourceMappingURL=execAsync.js.map

/***/ },

/***/ 30878
(__unused_webpack_module, exports, __nested_webpack_require_704__) {


/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.getMachineId = void 0;
const fs_1 = __nested_webpack_require_704__(79896);
const execAsync_1 = __nested_webpack_require_704__(31223);
const api_1 = __nested_webpack_require_704__(63914);
const EXEC_TIMEOUT_MS = 5000;
async function getMachineId() {
    try {
        const result = await fs_1.promises.readFile('/etc/hostid', { encoding: 'utf8' });
        return result.trim();
    }
    catch (e) {
        api_1.diag.debug(`error reading machine id: ${e}`);
    }
    try {
        const result = await (0, execAsync_1.execFileAsync)('/bin/kenv', ['-q', 'smbios.system.uuid'], { timeout: EXEC_TIMEOUT_MS });
        return result.stdout.trim();
    }
    catch (e) {
        api_1.diag.debug(`error reading machine id: ${e}`);
    }
    return undefined;
}
exports.getMachineId = getMachineId;
//# sourceMappingURL=getMachineId-bsd.js.map

/***/ }

};


/***/ }

};
