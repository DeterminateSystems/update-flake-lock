export const __webpack_esm_id__ = 978;
export const __webpack_esm_ids__ = [978];
export const __webpack_esm_modules__ = {

/***/ 2978
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __webpack_esm_id__: () => (/* binding */ __webpack_esm_id__),
/* harmony export */   __webpack_esm_ids__: () => (/* binding */ __webpack_esm_ids__),
/* harmony export */   __webpack_esm_modules__: () => (/* binding */ __webpack_esm_modules__)
/* harmony export */ });
const __webpack_esm_id__ = 273;
const __webpack_esm_ids__ = [273];
const __webpack_esm_modules__ = {

/***/ 57273
(__unused_webpack_module, exports, __nested_webpack_require_170__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.getMachineId = void 0;
/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */
const fs_1 = __nested_webpack_require_170__(79896);
const api_1 = __nested_webpack_require_170__(63914);
async function getMachineId() {
    const paths = ['/etc/machine-id', '/var/lib/dbus/machine-id'];
    for (const path of paths) {
        try {
            const result = await fs_1.promises.readFile(path, { encoding: 'utf8' });
            return result.trim();
        }
        catch (e) {
            api_1.diag.debug(`error reading machine id: ${e}`);
        }
    }
    return undefined;
}
exports.getMachineId = getMachineId;
//# sourceMappingURL=getMachineId-linux.js.map

/***/ }

};


/***/ }

};
