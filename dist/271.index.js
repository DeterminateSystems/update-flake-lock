export const __webpack_esm_id__ = 271;
export const __webpack_esm_ids__ = [271];
export const __webpack_esm_modules__ = {

/***/ 2271
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __webpack_esm_id__: () => (/* binding */ __webpack_esm_id__),
/* harmony export */   __webpack_esm_ids__: () => (/* binding */ __webpack_esm_ids__),
/* harmony export */   __webpack_esm_modules__: () => (/* binding */ __webpack_esm_modules__)
/* harmony export */ });
const __webpack_esm_id__ = 168;
const __webpack_esm_ids__ = [168];
const __webpack_esm_modules__ = {

/***/ 14239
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

/***/ 17168
(__unused_webpack_module, exports, __nested_webpack_require_616__) {


/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.getMachineId = void 0;
const execAsync_1 = __nested_webpack_require_616__(14239);
const api_1 = __nested_webpack_require_616__(63914);
async function getMachineId() {
    try {
        const result = await (0, execAsync_1.execAsync)('ioreg -rd1 -c "IOPlatformExpertDevice"');
        const idLine = result.stdout
            .split('\n')
            .find(line => line.includes('IOPlatformUUID'));
        if (!idLine) {
            return undefined;
        }
        const parts = idLine.split('" = "');
        if (parts.length === 2) {
            return parts[1].slice(0, -1);
        }
    }
    catch (e) {
        api_1.diag.debug(`error reading machine id: ${e}`);
    }
    return undefined;
}
exports.getMachineId = getMachineId;
//# sourceMappingURL=getMachineId-darwin.js.map

/***/ }

};


/***/ }

};
