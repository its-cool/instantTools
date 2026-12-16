import { registerTool } from '@/core/registry'

registerTool({
  id: 'text-diff',
  name: '文本对比',
  description: '并排对比两段文本，高亮差异，支持多种语言',
  category: 'text',
  icon: 'Document',
  route: '/text/diff',
  component: () => import('./TextDiff.vue'),
  keywords: ['diff', '对比', '文本', '差异', '比较', 'compare'],
})

registerTool({
  id: 'url-codec',
  name: 'URL 编解码',
  description: 'URL 编码与解码，支持 encodeURIComponent / encodeURI 与表单空格转换',
  category: 'text',
  icon: 'Link',
  route: '/text/url-codec',
  component: () => import('./UrlCodec.vue'),
  keywords: ['url', 'uri', 'encode', 'decode', '编码', '解码', '转义', '转码', 'escape'],
})
