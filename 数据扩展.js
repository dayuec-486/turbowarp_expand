(function(Scratch) {
  'use strict';

  class DataEx {
    constructor() {
      this.arr = {};
      this.arr2d = {};
      this.dict = {};
    }

    getInfo() {
      return {
        id: 'DataEx',
        name: '数据扩展',
        color1: '#4285F4',

        blocks: [
          // 数组
          {
            opcode: 'newArray',
            blockType: Scratch.BlockType.COMMAND,
            text: '新建数组 [n]',
            arguments: { n: { type: Scratch.ArgumentType.STRING, defaultValue: 'a' } }
          },
          {
            opcode: 'getArray',
            blockType: Scratch.BlockType.REPORTER,
            text: '数组 [n]',
            arguments: { n: { type: Scratch.ArgumentType.STRING, defaultValue: 'a' } }
          },
          {
            opcode: 'setArray',
            blockType: Scratch.BlockType.COMMAND,
            text: '数组 [n] 第 [i] 项设为 [v]',
            arguments: {
              n: { type: Scratch.ArgumentType.STRING, defaultValue: 'a' },
              i: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              v: { type: Scratch.ArgumentType.STRING, defaultValue: '' }
            }
          },
          {
            opcode: 'getArrayAt',
            blockType: Scratch.BlockType.REPORTER,
            text: '数组 [n] 第 [i] 项',
            arguments: {
              n: { type: Scratch.ArgumentType.STRING, defaultValue: 'a' },
              i: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
            }
          },
          // 新增：删除数组某项
          {
            opcode: 'deleteArrayAt',
            blockType: Scratch.BlockType.COMMAND,
            text: '删除数组 [n] 第 [i] 项',
            arguments: {
              n: { type: Scratch.ArgumentType.STRING, defaultValue: 'a' },
              i: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
            }
          },
          // 新增：清空数组
          {
            opcode: 'clearArray',
            blockType: Scratch.BlockType.COMMAND,
            text: '清空数组 [n]',
            arguments: { n: { type: Scratch.ArgumentType.STRING, defaultValue: 'a' } }
          },

          // 二维数组
          {
            opcode: 'newArray2D',
            blockType: Scratch.BlockType.COMMAND,
            text: '新建二维数组 [n]',
            arguments: { n: { type: Scratch.ArgumentType.STRING, defaultValue: 'm' } }
          },
          {
            opcode: 'getArray2D',
            blockType: Scratch.BlockType.REPORTER,
            text: '二维数组 [n]',
            arguments: { n: { type: Scratch.ArgumentType.STRING, defaultValue: 'm' } }
          },
          {
            opcode: 'setArray2D',
            blockType: Scratch.BlockType.COMMAND,
            text: '二维数组 [n] 行 [r] 列 [c] 设为 [v]',
            arguments: {
              n: { type: Scratch.ArgumentType.STRING, defaultValue: 'm' },
              r: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              c: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              v: { type: Scratch.ArgumentType.STRING, defaultValue: '' }
            }
          },
          {
            opcode: 'getArray2DAt',
            blockType: Scratch.BlockType.REPORTER,
            text: '二维数组 [n] 行 [r] 列 [c]',
            arguments: {
              n: { type: Scratch.ArgumentType.STRING, defaultValue: 'm' },
              r: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              c: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
            }
          },
          // 新增：清空二维数组
          {
            opcode: 'clearArray2D',
            blockType: Scratch.BlockType.COMMAND,
            text: '清空二维数组 [n]',
            arguments: { n: { type: Scratch.ArgumentType.STRING, defaultValue: 'm' } }
          },

          // 字典
          {
            opcode: 'newDict',
            blockType: Scratch.BlockType.COMMAND,
            text: '新建字典 [n]',
            arguments: { n: { type: Scratch.ArgumentType.STRING, defaultValue: 'd' } }
          },
          {
            opcode: 'getDict',
            blockType: Scratch.BlockType.REPORTER,
            text: '字典 [n]',
            arguments: { n: { type: Scratch.ArgumentType.STRING, defaultValue: 'd' } }
          },
          {
            opcode: 'setDict',
            blockType: Scratch.BlockType.COMMAND,
            text: '字典 [n] 键 [k] 设为 [v]',
            arguments: {
              n: { type: Scratch.ArgumentType.STRING, defaultValue: 'd' },
              k: { type: Scratch.ArgumentType.STRING, defaultValue: 'key' },
              v: { type: Scratch.ArgumentType.STRING, defaultValue: '' }
            }
          },
          {
            opcode: 'getDictAt',
            blockType: Scratch.BlockType.REPORTER,
            text: '字典 [n] 键 [k]',
            arguments: {
              n: { type: Scratch.ArgumentType.STRING, defaultValue: 'd' },
              k: { type: Scratch.ArgumentType.STRING, defaultValue: 'key' }
            }
          },
          // 新增：清空字典
          {
            opcode: 'clearDict',
            blockType: Scratch.BlockType.COMMAND,
            text: '清空字典 [n]',
            arguments: { n: { type: Scratch.ArgumentType.STRING, defaultValue: 'd' } }
          },

          // 占位积木
          {
            opcode: 'placeholder',
            blockType: Scratch.BlockType.COMMAND,
            text: 'B站大岳晨'
          }
        ]
      };
    }

    // 数组
    newArray({ n }) { this.arr[n] = []; }
    getArray({ n }) { return JSON.stringify(this.arr[n] || []); }
    setArray({ n, i, v }) {
      const a = this.arr[n];
      if (!a) return;
      const idx = Math.floor(i) - 1;
      if (idx >= 0) a[idx] = v;
    }
    getArrayAt({ n, i }) {
      const a = this.arr[n] || [];
      return a[Math.floor(i) - 1] ?? '';
    }
    // 新增：删除数组某项
    deleteArrayAt({ n, i }) {
      const a = this.arr[n];
      if (!a) return;
      const idx = Math.floor(i) - 1;
      if (idx >= 0 && idx < a.length) a.splice(idx, 1);
    }
    // 新增：清空数组
    clearArray({ n }) {
      if (this.arr[n]) this.arr[n] = [];
    }

    // 二维数组
    newArray2D({ n }) { this.arr2d[n] = []; }
    getArray2D({ n }) { return JSON.stringify(this.arr2d[n] || []); }
    setArray2D({ n, r, c, v }) {
      const m = this.arr2d[n];
      if (!m) return;
      const y = Math.floor(r) - 1;
      const x = Math.floor(c) - 1;
      if (!m[y]) m[y] = [];
      m[y][x] = v;
    }
    getArray2DAt({ n, r, c }) {
      const m = this.arr2d[n] || [];
      return m[Math.floor(r) - 1]?.[Math.floor(c) - 1] ?? '';
    }
    // 新增：清空二维数组
    clearArray2D({ n }) {
      if (this.arr2d[n]) this.arr2d[n] = [];
    }

    // 字典
    newDict({ n }) { this.dict[n] = {}; }
    getDict({ n }) { return JSON.stringify(this.dict[n] || {}); }
    setDict({ n, k, v }) {
      const d = this.dict[n];
      if (d) d[k] = v;
    }
    getDictAt({ n, k }) {
      const d = this.dict[n] || {};
      return d[k] ?? '';
    }
    // 新增：清空字典
    clearDict({ n }) {
      if (this.dict[n]) this.dict[n] = {};
    }

    // 占位积木
    placeholder() {
      // 无作用
    }
  }

  Scratch.extensions.register(new DataEx());
})(Scratch);