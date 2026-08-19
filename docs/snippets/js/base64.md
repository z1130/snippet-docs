<script setup>
import { ref, computed } from 'vue'

const Base64 = {
  encode: (str) =>
    btoa(
      encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (match, p1) =>
        String.fromCharCode('0x' + p1)
      )
    ),
  decode: (str) =>
    decodeURIComponent(
      atob(str)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    ),
}

const input = ref('你好，Code Vault 2026')
const encoded = computed(() => {
  try {
    return Base64.encode(input.value)
  } catch {
    return '（编码失败）'
  }
})
const roundtrip = computed(() => {
  try {
    return Base64.decode(encoded.value)
  } catch {
    return '（解码失败）'
  }
})
</script>

# Base64 加解密

## 微信小程序端（无 `btoa`/`atob`，纯算法实现）

```javascript
const Base64 = {
  _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",

  _utf8_encode: (string) => {
    string = string.replace(/\r\n/g, "\n")
    var utftext = ""
    for (var n = 0; n < string.length; n++) {
      var c = string.charCodeAt(n)
      if (c < 128) {
        utftext += String.fromCharCode(c)
      } else if (c > 127 && c < 2048) {
        utftext += String.fromCharCode((c >> 6) | 192)
        utftext += String.fromCharCode((c & 63) | 128)
      } else {
        utftext += String.fromCharCode((c >> 12) | 224)
        utftext += String.fromCharCode(((c >> 6) & 63) | 128)
        utftext += String.fromCharCode((c & 63) | 128)
      }
    }
    return utftext
  },

  _utf8_decode: (utftext) => {
    var string = ""
    var i = 0
    var c, c1, c2, c3
    while (i < utftext.length) {
      c = utftext.charCodeAt(i)
      if (c < 128) {
        string += String.fromCharCode(c)
        i++
      } else if (c > 191 && c < 224) {
        c1 = utftext.charCodeAt(i + 1)
        string += String.fromCharCode(((c & 31) << 6) | (c1 & 63))
        i += 2
      } else {
        c1 = utftext.charCodeAt(i + 1)
        c2 = utftext.charCodeAt(i + 2)
        string += String.fromCharCode(
          ((c & 15) << 12) | ((c1 & 63) << 6) | (c2 & 63)
        )
        i += 3
      }
    }
    return string
  },

  encode: (input) => {
    var output = ""
    var chr1, chr2, chr3, enc1, enc2, enc3, enc4
    var i = 0
    input = Base64._utf8_encode(input)
    while (i < input.length) {
      chr1 = input.charCodeAt(i++)
      chr2 = input.charCodeAt(i++)
      chr3 = input.charCodeAt(i++)
      enc1 = chr1 >> 2
      enc2 = ((chr1 & 3) << 4) | (chr2 >> 4)
      enc3 = ((chr2 & 15) << 2) | (chr3 >> 6)
      enc4 = chr3 & 63
      if (isNaN(chr2)) {
        enc3 = enc4 = 64
      } else if (isNaN(chr3)) {
        enc4 = 64
      }
      output +=
        Base64._keyStr.charAt(enc1) +
        Base64._keyStr.charAt(enc2) +
        Base64._keyStr.charAt(enc3) +
        Base64._keyStr.charAt(enc4)
    }
    return output
  },

  decode: (input) => {
    var output = ""
    var chr1, chr2, chr3
    var enc1, enc2, enc3, enc4
    var i = 0
    if (input == undefined || input == null) {
      return
    }
    input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "")
    while (i < input.length) {
      enc1 = Base64._keyStr.indexOf(input.charAt(i++))
      enc2 = Base64._keyStr.indexOf(input.charAt(i++))
      enc3 = Base64._keyStr.indexOf(input.charAt(i++))
      enc4 = Base64._keyStr.indexOf(input.charAt(i++))
      chr1 = (enc1 << 2) | (enc2 >> 4)
      chr2 = ((enc2 & 15) << 4) | (enc3 >> 2)
      chr3 = ((enc3 & 3) << 6) | enc4
      output += String.fromCharCode(chr1)
      if (enc3 != 64) {
        output += String.fromCharCode(chr2)
      }
      if (enc4 != 64) {
        output += String.fromCharCode(chr3)
      }
    }
    output = Base64._utf8_decode(output)
    return output
  },
}

export default {
  encode: Base64.encode,
  decode: Base64.decode,
}
```

## 浏览器端（原生 `btoa`/`atob`）

```javascript
const Base64 = {
  encode: str => btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (match, p1) => String.fromCharCode('0x' + p1))),

  decode: str =>
    decodeURIComponent(
      atob(str)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    ),
}

export default Base64
```

<DemoBox title="浏览器端演示：输入任意文本（含中文），实时查看编码与解码回环">
  <div class="b64-panel">
    <label class="b64-row">
      <span class="b64-label">原文</span>
      <input v-model="input" class="b64-input" />
    </label>
    <div class="b64-row">
      <span class="b64-label">Base64</span>
      <code class="b64-result">{{ encoded }}</code>
    </div>
    <div class="b64-row">
      <span class="b64-label">解码回环</span>
      <code class="b64-result">{{ roundtrip }}</code>
    </div>
  </div>
</DemoBox>

<style scoped>
.b64-panel {
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 14px;
}

.b64-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.b64-row + .b64-row {
  margin-top: 10px;
}

.b64-label {
  flex-shrink: 0;
  width: 70px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.b64-input {
  width: 100%;
  padding: 5px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
}

.b64-result {
  word-break: break-all;
  color: var(--vp-c-brand-1);
}
</style>
