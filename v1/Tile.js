"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Color_1 = __importDefault(require("./Color"));
const Vector_1 = __importDefault(require("./Vector"));
;
class Tile {
    constructor(options) {
        this.id = Math.random().toString(36).slice(2);
        this.char = options.char || ' ';
        this.color = options.color || new Color_1.default();
        this.background = options.background || new Color_1.default(0, 0, 0, 1);
        this.pos = options.pos || new Vector_1.default(0, 0);
        this.isVisible = options.isVisible || true;
    }
}
exports.default = Tile;
