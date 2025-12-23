# 招聘流程验证系统 (Recruitment Process Validation Platform)

一个专为外包公司设计的招聘流程验证平台，用于验证员工经验生成的招聘流程是否与实际工作条件相符。

## 功能特点

### 文件上传
- 支持多种文件格式：JSON、TXT、DOCX、PDF
- 拖拽上传支持
- 自动解析文件内容

### 验证功能
- **判定选项**：通过、需修改、删除、待定
- **修改内容**：提供文本输入框用于填写修正内容
- **验证人员**：记录验证者姓名
- **验证日期**：自动填充验证时间

### 数据管理
- 按阶段分类显示验证项
- 多种筛选条件（全部、待验证、已通过、需修改、已删除、待定）
- 实时进度追踪
- 本地存储自动保存进度
- 导出验证结果为 JSON 文件

## 快速开始

### 方法一：直接打开
1. 用浏览器打开 `index.html` 文件
2. 上传需要验证的文件
3. 输入验证人员姓名
4. 开始验证

### 方法二：使用本地服务器
```bash
# 使用 Python
python -m http.server 8000

# 或使用 Node.js
npx serve .
```

然后访问 `http://localhost:8000`

## 文件结构

```
validation-website/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── app.js          # 应用逻辑
└── README.md       # 说明文档
```

## 数据格式

### 输入数据格式（JSON）
```json
{
  "metadata": {
    "source_file": "原文件名",
    "created_at": "2024-12-23",
    "total_items": 60,
    "judgement_options": ["通过", "需修改", "删除", "待定"]
  },
  "Stage_1_Requirement_Insight": [
    {
      "id": "INT-S1-001",
      "category": "Fact",
      "original_comment": "需验证的内容",
      "judgement": "",
      "judged_by": "",
      "modified_content": "",
      "judge_date": ""
    }
  ]
}
```

### 输出数据格式
验证完成后导出的 JSON 文件将包含所有验证结果：
- `judgement`: 验证判定结果
- `judged_by`: 验证人员姓名
- `modified_content`: 修改后的内容（如有）
- `judge_date`: 验证日期时间

## 使用说明

1. **上传文件**：点击上传区域或拖拽文件到指定区域
2. **输入姓名**：在顶部输入框填写验证人员姓名
3. **选择阶段**：点击阶段按钮切换不同阶段的验证项
4. **进行验证**：
   - 点击判定按钮（通过/需修改/删除/待定）
   - 如需修改，在文本框中输入正确内容
5. **筛选查看**：使用筛选按钮查看特定状态的验证项
6. **导出结果**：点击"导出结果"按钮下载验证后的 JSON 文件

## 浏览器支持

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 技术栈

- HTML5
- CSS3 (CSS Variables, Flexbox, Grid)
- JavaScript (ES6+)
- Mammoth.js (DOCX 解析)
- PDF.js (PDF 解析)

## 注意事项

- 验证进度会自动保存在浏览器本地存储中
- 刷新页面后可恢复上次的验证进度
- 建议验证完成后及时导出结果
- PDF 解析可能无法完美处理复杂排版的文档

## 许可证

MIT License

