export const __webpack_esm_id__ = 509;
export const __webpack_esm_ids__ = [509];
export const __webpack_esm_modules__ = {

/***/ 6509
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __webpack_esm_id__: () => (/* binding */ __webpack_esm_id__),
/* harmony export */   __webpack_esm_ids__: () => (/* binding */ __webpack_esm_ids__),
/* harmony export */   __webpack_esm_modules__: () => (/* binding */ __webpack_esm_modules__)
/* harmony export */ });
const __webpack_esm_id__ = 54;
const __webpack_esm_ids__ = [54];
const __webpack_esm_modules__ = {

/***/ 14239
(__unused_webpack_module, exports, __nested_webpack_require_168__) {


/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.execAsync = void 0;
const child_process = __nested_webpack_require_168__(35317);
const util = __nested_webpack_require_168__(39023);
exports.execAsync = util.promisify(child_process.exec);
//# sourceMappingURL=execAsync.js.map

/***/ },

/***/ 10054
(__unused_webpack_module, exports, __nested_webpack_require_614__) {


/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.getMachineId = void 0;
const fs_1 = __nested_webpack_require_614__(79896);
const execAsync_1 = __nested_webpack_require_614__(14239);
const api_1 = __nested_webpack_require_614__(63914);
async function getMachineId() {
    try {
        const result = await fs_1.promises.readFile('/etc/hostid', { encoding: 'utf8' });
        return result.trim();
    }
    catch (e) {
        api_1.diag.debug(`error reading machine id: ${e}`);
    }
    try {
        const result = await (0, execAsync_1.execAsync)('kenv -q smbios.system.uuid');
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
