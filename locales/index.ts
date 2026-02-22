export type Locale = 'en' | 'zh' | 'ja';

export const translations = {
    en: {
        // Header
        'app.title': 'SpecXray',
        'app.subtitle': 'Reverse-Engineer PDF Designs',
        'app.uploadBtn': 'Upload PDF',
        'app.exportBtn': 'Export JSON',

        // Upload Zone
        'upload.title': 'Get Started',
        'upload.desc': 'Drop your PDF instructions or product manual here to extract typography, colors, and layout styles.',
        'upload.selectBtn': 'Select PDF File',
        'upload.note': 'Max file size: 50MB. Fully local processing.',

        // Status Bar
        'status.pages': 'Pages',
        'status.localProcessing': 'Local Processing',

        // Tabs
        'tab.typography': 'Typography',
        'tab.colors': 'Color Palette',
        'tab.export': 'Design Tokens',

        // Typography Tab
        'type.title': 'Extracted Typography',
        'type.stylesDetected': 'styles detected',
        'type.notFound.title': 'No Text Styles Found',
        'type.notFound.desc': 'This PDF might be a scanned image without a selectable text layer. Try a document with digital text.',

        // Typography Card (Roles)
        'role.heading': 'heading',
        'role.subheading': 'subheading',
        'role.body': 'body',
        'role.caption': 'caption',
        'role.other': 'other',
        'type.usedTimes': 'Used {0} times',
        'type.font': 'Font:',
        'type.size': 'Size:',
        'type.weight': 'Weight:',
        'type.copyCss': 'Copy CSS',
        'type.hideDetails': 'Hide Details',
        'type.viewCss': 'View CSS',
        'type.sampleFallback': 'The quick brown fox jumps over the lazy dog.',

        // Color Tab
        'color.title': 'Color Palette',
        'color.notFound': 'No colors could be extracted from this document.',
        'color.about.title': 'About Color Extraction',
        'color.about.desc': "Colors are extracted from the PDF's graphic operators (fill, stroke, gray). Click any swatch to copy its hex value. CMYK colors are approximated to RGB.",

        // Color Types
        'colorType.text': 'text',
        'colorType.graphic': 'graphic',
        'colorType.background': 'background',

        // Export Tab
        'export.title': 'Design Tokens',
        'export.copyAll': 'Copy All JSON',

        // PDF Previewer
        'preview.pageOf': 'Page {0} of {1}',

        // Toasts (Messages)
        'toast.cssCopied': 'CSS copied to clipboard',
        'toast.colorCopied': 'Color {0} copied',
        'toast.jsonCopied': 'JSON copied to clipboard',
        'toast.exported': 'Design tokens exported',

        // Errors
        'error.sizeLimit': 'File size ({0}MB) exceeds the 50MB limit.',
        'error.invalidType': 'Please upload a valid PDF file.',
        'error.parseFailed': 'Failed to parse PDF: {0}',
        'error.corrupted': 'Failed to parse PDF. The document may be corrupted or password-protected.',
    },

    zh: {
        // Header
        'app.title': 'SpecXray (设计透视镜)',
        'app.subtitle': '逆向工程 PDF 设计规范',
        'app.uploadBtn': '上传 PDF',
        'app.exportBtn': '导出 JSON',

        // Upload Zone
        'upload.title': '开始使用',
        'upload.desc': '将 PDF 说明书或产品手册拖放到此处，即可提取排版、颜色和布局样式。',
        'upload.selectBtn': '选择 PDF 文件',
        'upload.note': '最大文件限制：50MB。完全本地处理，无数据上传。',

        // Status Bar
        'status.pages': '页',
        'status.localProcessing': '本地处理中',

        // Tabs
        'tab.typography': '排版样式',
        'tab.colors': '色彩画板',
        'tab.export': '设计 Token',

        // Typography Tab
        'type.title': '已提取的排版',
        'type.stylesDetected': '种样式',
        'type.notFound.title': '未找到文本样式',
        'type.notFound.desc': '这份 PDF 可能是扫描件，没有可选择的文本层。请尝试包含数字文本的文档。',

        // Typography Card (Roles)
        'role.heading': '大标题',
        'role.subheading': '副标题',
        'role.body': '正文',
        'role.caption': '说明',
        'role.other': '其他',
        'type.usedTimes': '使用了 {0} 次',
        'type.font': '字体:',
        'type.size': '字号:',
        'type.weight': '字重:',
        'type.copyCss': '复制 CSS',
        'type.hideDetails': '收起详情',
        'type.viewCss': '查看 CSS',
        'type.sampleFallback': '敏捷的棕色狐狸跳过了懒狗。',

        // Color Tab
        'color.title': '色彩画板',
        'color.notFound': '无法从该文档中提取颜色。',
        'color.about.title': '关于颜色提取',
        'color.about.desc': '颜色是从 PDF 的图形操作符（填充、描边、灰度）中提取的。点击色块即可复制 HEX 值。CMYK 颜色已被近似转换为 RGB。',

        // Color Types
        'colorType.text': '文本',
        'colorType.graphic': '图形',
        'colorType.background': '背景',

        // Export Tab
        'export.title': 'Design Tokens',
        'export.copyAll': '复制全部 JSON',

        // PDF Previewer
        'preview.pageOf': '第 {0} 页，共 {1} 页',

        // Toasts (Messages)
        'toast.cssCopied': '已复制 CSS 到剪贴板',
        'toast.colorCopied': '已复制颜色 {0}',
        'toast.jsonCopied': '已复制 JSON 到剪贴板',
        'toast.exported': 'Design Tokens 导出成功',

        // Errors
        'error.sizeLimit': '文件大小 ({0}MB) 超过 50MB 限制。',
        'error.invalidType': '请上传有效的 PDF 文件。',
        'error.parseFailed': '解析 PDF 失败: {0}',
        'error.corrupted': '解析 PDF 失败。该文档可能已损坏或受密码保护。',
    },

    ja: {
        // Header
        'app.title': 'SpecXray (設計透視鏡)',
        'app.subtitle': 'PDFデザインの仕様をリバースエンジニアリング',
        'app.uploadBtn': 'PDFをアップロード',
        'app.exportBtn': 'JSONをエクスポート',

        // Upload Zone
        'upload.title': 'はじめに',
        'upload.desc': 'PDFの取扱説明書や製品マニュアルをここにドロップすると、タイポグラフィ、カラー、レイアウトスタイルを抽出します。',
        'upload.selectBtn': 'PDFファイルを選択',
        'upload.note': '最大ファイルサイズ: 50MB。完全にローカルで処理されます。',

        // Status Bar
        'status.pages': 'ページ',
        'status.localProcessing': 'ローカル処理中',

        // Tabs
        'tab.typography': 'タイポグラフィ',
        'tab.colors': 'カラーパレット',
        'tab.export': 'デザインデータ (Token)',

        // Typography Tab
        'type.title': '抽出されたタイポグラフィ',
        'type.stylesDetected': 'スタイル検出',
        'type.notFound.title': 'テキストスタイルが見つかりません',
        'type.notFound.desc': 'このPDFは選択可能なテキストレイヤーがないスキャン画像かもしれません。デジタルテキストを含むドキュメントをお試しください。',

        // Typography Card (Roles)
        'role.heading': '見出し',
        'role.subheading': '小見出し',
        'role.body': '本文',
        'role.caption': 'キャプション',
        'role.other': 'その他',
        'type.usedTimes': '{0} 回使用',
        'type.font': 'フォント:',
        'type.size': 'サイズ:',
        'type.weight': 'ウェイト:',
        'type.copyCss': 'CSSをコピー',
        'type.hideDetails': '詳細を隠す',
        'type.viewCss': 'CSSを表示',
        'type.sampleFallback': 'すばしっこい茶色の狐はのろまな犬を飛び越える。',

        // Color Tab
        'color.title': 'カラーパレット',
        'color.notFound': 'このドキュメントから色を抽出できませんでした。',
        'color.about.title': '色抽出について',
        'color.about.desc': '色はPDFのグラフィックオペレータ（塗りつぶし、境界線、グレー）から抽出されます。スウォッチをクリックするとHEX値がコピーされます。CMYKカラーはRGBに近似変換されます。',

        // Color Types
        'colorType.text': 'テキスト',
        'colorType.graphic': 'グラフィック',
        'colorType.background': '背景',

        // Export Tab
        'export.title': 'デザインデータ (Token)',
        'export.copyAll': 'すべてのJSONをコピー',

        // PDF Previewer
        'preview.pageOf': '{0} / {1} ページ',

        // Toasts (Messages)
        'toast.cssCopied': 'CSSをクリップボードにコピーしました',
        'toast.colorCopied': '色 {0} をコピーしました',
        'toast.jsonCopied': 'JSONをクリップボードにコピーしました',
        'toast.exported': 'デザインデータをエクスポートしました',

        // Errors
        'error.sizeLimit': 'ファイルサイズ ({0}MB) が50MBの制限を超えています。',
        'error.invalidType': '有効なPDFファイルをアップロードしてください。',
        'error.parseFailed': 'PDFの解析に失敗しました: {0}',
        'error.corrupted': 'PDFの解析に失敗しました。ドキュメントが破損しているか、パスワード保護されています。',
    }
};
