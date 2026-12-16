<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import SplitPane from '@/shared/components/SplitPane.vue'
import CopyButton from '@/shared/components/CopyButton.vue'
import { downloadText } from '@/shared/utils/download'

type Mode = 'encode' | 'decode'
type EncodeStyle = 'component' | 'uri'

const mode = ref<Mode>('encode')
const style = ref<EncodeStyle>('component')
const formMode = ref(false)
const input = ref('https://example.com/搜索?q=你好 世界&lang=中文')

const result = computed<{ text: string; error: boolean }>(() => {
  const raw = input.value
  if (!raw) return { text: '', error: false }
  try {
    if (mode.value === 'encode') {
      const encoded = style.value === 'component' ? encodeURIComponent(raw) : encodeURI(raw)
      return { text: formMode.value ? encoded.replace(/%20/g, '+') : encoded, error: false }
    }
    const prepared = formMode.value ? raw.replace(/\+/g, ' ') : raw
    const decoded = style.value === 'component' ? decodeURIComponent(prepared) : decodeURI(prepared)
    return { text: decoded, error: false }
  } catch {
    return { text: '解码失败：输入包含非法的百分号编码序列（如单独的 % 或 %ZZ）', error: true }
  }
})

const output = computed(() => result.value.text)

function swap() {
  if (!output.value) return
  input.value = output.value
  mode.value = mode.value === 'encode' ? 'decode' : 'encode'
}

function clearInput() {
  input.value = ''
}

function downloadResult() {
  if (!output.value) {
    ElMessage.warning('没有可下载的结果')
    return
  }
  downloadText(output.value, mode.value === 'encode' ? 'url-encoded.txt' : 'url-decoded.txt')
}
</script>

<template>
  <div class="tool-page">
    <div class="tool-page__header">
      <h2>URL 编解码</h2>
      <p>URL 编码与解码，支持 encodeURIComponent / encodeURI 及表单空格（+）转换</p>
    </div>

    <div class="tool-page__toolbar">
      <el-radio-group v-model="mode" size="small">
        <el-radio-button value="encode">编码</el-radio-button>
        <el-radio-button value="decode">解码</el-radio-button>
      </el-radio-group>

      <el-radio-group v-model="style" size="small">
        <el-radio-button value="component">encodeURIComponent</el-radio-button>
        <el-radio-button value="uri">encodeURI</el-radio-button>
      </el-radio-group>

      <el-checkbox v-model="formMode" size="small">表单模式（空格 ↔ +）</el-checkbox>

      <el-button size="small" :disabled="!output" @click="swap">交换并切换</el-button>
      <CopyButton :text="output" />
      <el-button size="small" :disabled="!output" @click="downloadResult">下载</el-button>
      <el-button size="small" :disabled="!input" @click="clearInput">清空</el-button>
    </div>

    <div class="tool-page__content">
      <SplitPane>
        <template #left>
          <div class="codec-pane">
            <div class="codec-pane__label">
              {{ mode === 'encode' ? '原文' : '编码后的文本' }}
              <span class="codec-pane__count">{{ input.length }} 字符</span>
            </div>
            <textarea v-model="input" class="codec-textarea"
              :placeholder="mode === 'encode' ? '输入需要编码的文本，如：https://example.com/?q=搜索' : '输入需要解码的文本，如：https%3A%2F%2Fexample.com'"></textarea>
          </div>
        </template>
        <template #right>
          <div class="codec-pane">
            <div class="codec-pane__label">
              {{ mode === 'encode' ? '编码结果' : '解码结果' }}
              <span class="codec-pane__count">{{ output.length }} 字符</span>
            </div>
            <textarea :value="output" class="codec-textarea codec-textarea--output" :class="{ 'codec-textarea--error': result.error }"
              readonly placeholder="结果将在此显示"></textarea>
          </div>
        </template>
      </SplitPane>
    </div>
  </div>
</template>

<style scoped>
.codec-pane {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.codec-pane__label {
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  font-size: 13px;
  font-weight: 500;
  background: var(--el-fill-color-light);
  border-bottom: 1px solid var(--el-border-color);
}

.codec-pane__count {
  color: var(--el-text-color-secondary);
  font-weight: 400;
}

.codec-textarea {
  flex: 1;
  width: 100%;
  padding: 10px 12px;
  border: none;
  outline: none;
  resize: none;
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 13px;
  line-height: 1.6;
  background: var(--el-bg-color);
  color: var(--el-text-color-primary);
  word-break: break-all;
}

.codec-textarea--output {
  color: var(--el-color-primary);
}

.codec-textarea--error {
  color: var(--el-color-danger);
}
</style>
