# Castor UI 组件库使用指南

> 基于 Element UI 二次封装的企业级 Vue 组件库 - AI 友好版本

---

## 📦 安装

```bash
npm install @polarwin/castor-ui
```

## 🚀 全局引入

```javascript
import Vue from 'vue';
import CastorUI from '@polarwin/castor-ui';
import '@polarwin/castor-ui/lib/castor-ui.css';

Vue.use(CastorUI, {
  pageSizeList: [10, 20, 50, 100] // 可选配置
});
```

---

## 📚 组件清单

| 组件 | 标签 | 说明 |
|------|------|------|
| CommonTable | `<ca-common-table>` | 通用表格 |
| CommonForm | `<ca-common-form>` | 通用表单 |
| CommonQuery | `<ca-common-query>` | 查询表单 |
| CommonDesc | `<ca-common-desc>` | 描述列表 |
| EditTable | `<ca-edit-table>` | 可编辑表格 |
| ReportTable | `<ca-report-table>` | 报表表格 |
| TreeEditTable | `<ca-tree-edit-table>` | 树形可编辑表格 |

---

## 🔷 CommonTable - 通用表格

### 基础用法

```vue
<template>
  <ca-common-table
    table-tag="user-list"
    :loading="loading"
    :dataSource="tableData"
    :columns="columns"
    :pagination="pagination"
    @page-index-change="handlePageIndexChange"
    @page-size-change="handlePageSizeChange"
  />
</template>

<script>
export default {
  data() {
    return {
      loading: false,
      tableData: [],
      pagination: { pageIndex: 1, pageSize: 20, total: 0 }
    };
  },
  computed: {
    columns() {
      return [
        { type: 'selection', label: '', dataField: 'selection' },
        { type: 'index', label: '序号', dataField: 'index' },
        { type: 'default', label: '用户名', dataField: 'username' },
        {
          type: 'date',
          label: '创建时间',
          dataField: 'createTime',
          extendProps: { format: 'YYYY-MM-DD HH:mm:ss' }
        },
        {
          type: 'operation',
          label: '操作',
          dataField: 'operation',
          extendProps: {
            buttons: [
              { text: '编辑', command: 'edit', type: 'text' },
              { text: '删除', command: 'delete', type: 'text' }
            ]
          }
        }
      ];
    }
  },
  methods: {
    handlePageIndexChange() {
      this.fetchList();
    },
    handlePageSizeChange() {
      this.fetchList();
    },
    fetchList() {
      // 拉取列表数据
    }
  }
};
</script>
```

### 主要 Props

- `dataSource` (Array) - 表格数据
- `columns` (Array) - 列配置
- `pagination` (Object) - 分页：`{ pageIndex, pageSize, total }`
- `loading` (Boolean) - 加载状态
- `tableTag` (String) - 表格标识，用于缓存列配置
- `addCommand` (Object) - 添加按钮配置
- `getList` (Function) - 刷新数据的方法

### 列配置 (columns)

```javascript
{
  type: 'default', // selection | index | date | link | operation
  label: '列名',
  dataField: '字段名',
  elementProps: { width: '100px', align: 'center' },
  extendProps: {
    format: 'YYYY-MM-DD', // 日期格式
    buttons: [] // 操作列按钮
  }
}
```

---

## 🔷 CommonForm - 通用表单

### 基础用法

```vue
<template>
  <ca-common-form
    ref="form"
    :model="formData"
    :fields="fields"
    :rowFieldsCount="2"
  />
</template>

<script>
export default {
  data() {
    return {
      formData: {
        username: '',
        email: '',
        gender: 1
      }
    };
  },
  computed: {
    fields() {
      return [
        {
          type: 'input',
          label: '用户名',
          dataField: 'username',
          elementProps: { placeholder: '请输入用户名' },
          rules: [{ required: true, message: '必填', trigger: 'blur' }]
        },
        {
          type: 'select',
          label: '性别',
          dataField: 'gender',
          extendProps: {
            options: [
              { label: '男', value: 1 },
              { label: '女', value: 2 }
            ]
          }
        }
      ];
    }
  },
  methods: {
    async submit() {
      const valid = await new Promise((resolve) => {
        this.$refs.form.$refs.form.validate((status) => resolve(status));
      });
      if (valid) {
        // 提交数据
      }
    }
  }
};
</script>
```

### 主要 Props

- `model` (Object) - 表单数据 ⚠️ 注意是 `model` 不是 `formData`
- `fields` (Array) - 表单项配置 ⚠️ 注意是 `fields` 不是 `formItems`
- `rowFieldsCount` (Number) - 每行显示几个字段，默认 2
- `operateType` (String) - 操作类型：`add` | `edit` | `view`
- `commands` (Array) - 底部按钮配置

### 字段配置 (fields)

```javascript
{
  type: 'input', // select | date | number | switch | radio | checkbox
  label: '字段标签',
  dataField: '字段名',
  columnSpan: 1, // 占据列数
  elementProps: { placeholder: '提示' },
  extendProps: {
    options: [{ label: '选项', value: 1 }] // select/radio/checkbox 使用
  },
  rules: [{ required: true, message: '必填' }]
}
```

---

## 🔷 CommonQuery - 查询表单

### 基础用法

```vue
<template>
  <ca-common-query
    :model="queryForm"
    :fields="fields"
    :commands="commands"
    @handleFilter="handleQuery"
    @handleReset="handleReset"
  />
</template>

<script>
export default {
  data() {
    return {
      queryForm: {
        keyword: '',
        status: null
      }
    };
  },
  computed: {
    fields() {
      return [
        {
          type: 'input',
          label: '关键字',
          dataField: 'keyword',
          elementProps: { placeholder: '请输入' }
        },
        {
          type: 'select',
          label: '状态',
          dataField: 'status',
          extendProps: {
            options: [
              { label: '启用', value: 1 },
              { label: '禁用', value: 0 }
            ]
          }
        }
      ];
    },
    commands() {
      return [
        {
          text: '查询',
          command: 'handleFilter',
          elementProps: { type: 'primary', icon: 'el-icon-search' }
        },
        {
          text: '重置',
          command: 'handleReset'
        }
      ];
    }
  },
  methods: {
    handleQuery() {
      // 执行查询
    },
    handleReset() {
      this.queryForm = {};
    }
  }
};
</script>
```

### 主要 Props

- `model` (Object) - 查询数据 ⚠️ 注意是 `model` 不是 `queryForm`
- `fields` (Array) - 查询项配置 ⚠️ 注意是 `fields` 不是 `queryItems`
- `commands` (Array) - 按钮配置
- `fixedRowCount` (Number) - 固定显示行数，默认 0（自动计算）

### 动态筛选字段

```javascript
{
  type: 'select',
  label: '可选字段',
  dataField: 'optional',
  showType: 'dynamic', // 需要点击"筛选"才显示
  extendProps: { options: [...] }
}
```

---

## 🔷 CommonDesc - 描述列表

### 基础用法

```vue
<template>
  <ca-common-desc
    title="用户详情"
    :model="userData"
    :fields="fields"
    :rowFieldsCount="2"
  />
</template>

<script>
export default {
  data() {
    return {
      userData: {
        id: 1001,
        username: '张三',
        createTime: '2024-01-01T10:30:00'
      }
    };
  },
  computed: {
    fields() {
      return [
        { type: 'default', label: '用户ID', dataField: 'id' },
        { type: 'default', label: '用户名', dataField: 'username' },
        {
          type: 'date',
          label: '创建时间',
          dataField: 'createTime',
          extendProps: { format: 'YYYY-MM-DD HH:mm:ss' }
        }
      ];
    }
  }
};
</script>
```

### 主要 Props

- `model` (Object) - 数据 ⚠️ 注意是 `model` 不是 `descData`
- `fields` (Array) - 字段配置 ⚠️ 注意是 `fields` 不是 `descItems`
- `rowFieldsCount` (Number) - 每行显示几个字段，默认 2
- `title` (String) - 标题
- `commands` (Array) - 按钮配置

---

## 🔷 EditTable - 可编辑表格

### 基础用法

```vue
<template>
  <ca-edit-table
    ref="editTable"
    :dataSource="tableData"
    :columns="columns"
    :addCommand="{ text: '添加', command: 'add' }"
    @update:validateStatus="(status) => (validateStatus = status)"
    @add="handleAdd"
    @delete="handleDelete"
  />
</template>

<script>
export default {
  data() {
    return {
      tableData: [],
      validateStatus: true
    };
  },
  computed: {
    columns() {
      return [
        {
          type: 'default',
          label: '产品名称',
          dataField: 'productName',
          editable: true,
          editType: 'select',
          rules: [{ required: true, message: '必填' }],
          extendProps: {
            options: [
              { label: '产品A', value: 'A' },
              { label: '产品B', value: 'B' }
            ]
          }
        },
        {
          type: 'default',
          label: '数量',
          dataField: 'quantity',
          editable: true,
          editType: 'number',
          rules: [{ required: true, message: '必填' }]
        }
      ];
    }
  },
  methods: {
    handleAdd() {
      this.$emit('add');
    },
    async submit() {
      if (!this.validateStatus) return;

      if (this.validateStatus) {
        // 提交数据
      }
    }
  }
};
</script>
```

### 主要 Props

- `dataSource` (Array) - 表格数据
- `columns` (Array) - 列配置（支持编辑）
- `addCommand` (Object) - 添加按钮配置
- `editTriggerMode` (String) - 编辑触发模式：`manual` | `auto`

---

## 🎯 完整示例 - 列表页

```vue
<template>
  <div>
    <!-- 查询区域 -->
    <ca-common-query
      :model="queryForm"
      :fields="queryFields"
      :commands="queryCommands"
      @handleFilter="handleQuery"
      @handleReset="handleReset"
    />

    <!-- 表格区域 -->
    <ca-common-table
      ref="table"
      table-tag="user-list"
      :loading="loading"
      :dataSource="tableData"
      :columns="columns"
      :pagination="pagination"
      :addCommand="{ text: '新增', command: 'add' }"
      :getList="fetchList"
      @add="handleAdd"
      @edit="handleEdit"
      @delete="handleDelete"
      @page-index-change="handlePageIndexChange"
      @page-size-change="handlePageSizeChange"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      loading: false,
      queryForm: {},
      tableData: [],
      pagination: { pageIndex: 1, pageSize: 20, total: 0 }
    };
  },
  computed: {
    queryFields() {
      return [
        {
          type: 'input',
          label: '关键字',
          dataField: 'keyword'
        }
      ];
    },
    queryCommands() {
      return [
        {
          text: '查询',
          command: 'handleFilter',
          elementProps: { type: 'primary' }
        },
        { text: '重置', command: 'handleReset' }
      ];
    },
    columns() {
      return [
        { type: 'selection', label: '', dataField: 'selection' },
        { type: 'index', label: '序号', dataField: 'index' },
        { type: 'default', label: '用户名', dataField: 'username' },
        {
          type: 'operation',
          label: '操作',
          dataField: 'operation',
          extendProps: {
            buttons: [
              { text: '编辑', command: 'edit', type: 'text' },
              { text: '删除', command: 'delete', type: 'text' }
            ]
          }
        }
      ];
    }
  },
  mounted() {
    this.fetchList();
  },
  methods: {
    async fetchList() {
      this.loading = true;
      try {
        const res = await this.$api.getUserList({
          ...this.queryForm,
          ...this.pagination
        });
        this.tableData = res.data.list;
        this.pagination.total = res.data.total;
      } finally {
        this.loading = false;
      }
    },
    handleQuery() {
      this.pagination.pageIndex = 1;
      this.fetchList();
    },
    handleReset() {
      this.queryForm = {};
      this.handleQuery();
    },
    handlePageIndexChange() {
      this.fetchList();
    },
    handlePageSizeChange() {
      this.fetchList();
    },
    handleAdd() {
      this.$router.push({ name: 'UserEdit' });
    },
    handleEdit(row) {
      this.$router.push({ name: 'UserEdit', params: { id: row.id } });
    },
    async handleDelete(row) {
      await this.$confirm('确认删除?', '提示');
      await this.$api.deleteUser(row.id);
      this.$message.success('删除成功');
      this.fetchList();
    }
  }
};
</script>
```

---

## ⚠️ 重要提醒

### Props 名称对照

| 组件 | ❌ 错误写法 | ✅ 正确写法 |
|------|-----------|-----------|
| CommonForm | `:formData` | `:model` |
| CommonForm | `:formItems` | `:fields` |
| CommonForm | `:colSpan` | `:rowFieldsCount` |
| CommonQuery | `:queryForm` | `:model` |
| CommonQuery | `:queryItems` | `:fields` |
| CommonDesc | `:descData` | `:model` |
| CommonDesc | `:descItems` | `:fields` |
| CommonDesc | `:colSpan` | `:rowFieldsCount` |

### 日期格式化

使用 **dayjs** 格式：
- `YYYY-MM-DD` → 2024-01-01
- `YYYY-MM-DD HH:mm:ss` → 2024-01-01 10:30:00
- `MM/DD/YYYY` → 01/01/2024

### 字段配置命名

表单项和查询项中：
- ❌ `colSpan` → ✅ `columnSpan` （占据列数）
- 使用 `visibleValidator` 控制显示/隐藏
- 使用 `disableValidator` 控制禁用状态

---

## 📖 更多文档

- **官方文档**: http://castor.polarwin.cn/
- **TypeScript 类型**: `node_modules/@polarwin/castor-ui/types/index.d.ts`

---

**版本**: 2.20.23  
**最后更新**: 2025-10-30
