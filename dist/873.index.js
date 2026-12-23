export const __webpack_esm_id__ = 873;
export const __webpack_esm_ids__ = [873];
export const __webpack_esm_modules__ = {

/***/ 8873
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __webpack_esm_id__: () => (/* binding */ __webpack_esm_id__),
/* harmony export */   __webpack_esm_ids__: () => (/* binding */ __webpack_esm_ids__),
/* harmony export */   __webpack_esm_modules__: () => (/* binding */ __webpack_esm_modules__)
/* harmony export */ });
const __webpack_esm_id__ = 737;
const __webpack_esm_ids__ = [737];
const __webpack_esm_modules__ = {

/***/ 65219
(__unused_webpack_module, exports, __nested_webpack_require_170__) {


/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.execAsync = void 0;
const child_process = __nested_webpack_require_170__(35317);
const util = __nested_webpack_require_170__(39023);
exports.execAsync = util.promisify(child_process.exec);
//# sourceMappingURL=execAsync.js.map

/***/ },

/***/ 29737
(__unused_webpack_module, exports, __nested_webpack_require_616__) {


/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.getMachineId = void 0;
const process = __nested_webpack_require_616__(932);
const execAsync_1 = __nested_webpack_require_616__(65219);
const api_1 = __nested_webpack_require_616__(63914);
async function getMachineId() {
    const args = 'QUERY HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography /v MachineGuid';
    let command = '%windir%\\System32\\REG.exe';
    if (process.arch === 'ia32' && 'PROCESSOR_ARCHITEW6432' in process.env) {
        command = '%windir%\\sysnative\\cmd.exe /c ' + command;
    }
    try {
        const result = await (0, execAsync_1.execAsync)(`${command} ${args}`);
        const parts = result.stdout.split('REG_SZ');
        if (parts.length === 2) {
            return parts[1].trim();
        }
    }
    catch (e) {
        api_1.diag.debug(`error reading machine id: ${e}`);
    }
    return undefined;
}
exports.getMachineId = getMachineId;
//# sourceMappingURL=getMachineId-win.js.map

/***/ }

};


/***/ }

};
