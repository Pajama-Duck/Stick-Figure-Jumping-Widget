"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Vector_1 = __importDefault(require("./Vector"));
;
const drawingOperation = (tile) => ({
    tile,
    char: tile.char,
    color: tile.color.clone(),
    background: tile.background.clone(),
    pos: tile.pos.clone(),
    isVisible: tile.isVisible
});
;
class Layer {
    constructor(options) {
        this.operations = [];
        this.opacity = options.opacity || 1;
        this.isVisible = options.isVisible || true;
        this.pos = options.pos || Vector_1.default.Zero();
        this.size = options.size;
        this._z = options.z || 0;
    }
    get z() { return this._z; }
    draw(tile) {
        this.operations.push(drawingOperation(tile));
    }
    clear() {
        this.operations = [];
    }
}
exports.default = Layer;
