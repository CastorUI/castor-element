# Copilot 指令

## 项目使用 Castor UI 组件库

本项目使用 **@polarwin/castor-ui** 组件库（基于 Element UI 二次封装）

---

## 组件库说明

### 可用组件

| 组件标签 | 说明 | 主要用途 |
|----------|------|----------|
| `<ca-common-table>` | 通用表格 | 列表页、数据展示 |
| `<ca-common-form>` | 通用表单 | 新增/编辑表单 |
| `<ca-common-query>` | 查询表单 | 列表页查询区域 |
| `<ca-common-desc>` | 描述列表 | 详情页数据展示 |
| `<ca-edit-table>` | 可编辑表格 | 明细数据录入 |
| `<ca-report-table>` | 报表表格 | 复杂报表展示 |
| `<ca-tree-edit-table>` | 树形可编辑表格 | 树形数据编辑 |

### ⚠️ 重要：Props 名称

**这些组件的 props 名称容易错！必须使用正确的名称：**

| 组件 | ❌ 错误 | ✅ 正确 |
|------|--------|--------|
| CommonForm | `:formData` | `:model` |
| CommonForm | `:formItems` | `:fields` |
| CommonForm | `:colSpan` | `:rowFieldsCount` |
| CommonQuery | `:queryForm` | `:model` |
| CommonQuery | `:queryItems` | `:fields` |
| CommonDesc | `:descData` | `:model` |
| CommonDesc | `:descItems` | `:fields` |

### 组件使用示例

#### CommonTable

```vue
<ca-common-table
  table-tag="user-list"
  :loading="loading"
  :dataSource="tableData"
  :columns="columns"
  :pagination="pagination"
  @page-index-change="handlePageIndexChange"
  @page-size-change="handlePageSizeChange"
/>

<!-- columns 配置 -->
columns: [
  { type: 'index', label: '序号', dataField: 'index' },
  { type: 'default', label: '用户名', dataField: 'username' },
  {
    type: 'date',
    label: '创建时间',
    dataField: 'createTime',
    extendProps: { format: 'YYYY-MM-DD HH:mm:ss' }
  }
]
```

#### CommonForm

```vue
<ca-common-form
  ref="form"
  :model="formData"
  :fields="fields"
  :rowFieldsCount="2"
/>

<!-- fields 配置 -->
fields: [
  {
    type: 'input',
    label: '用户名',
    dataField: 'username',
    rules: [{ required: true, message: '必填' }]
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
]

<!-- 调用 -->
await new Promise((resolve) => this.$refs.form.$refs.form.validate(resolve))
```

#### CommonQuery

```vue
<ca-common-query
  :model="queryForm"
  :fields="fields"
  :commands="commands"
  @handleFilter="handleQuery"
  @handleReset="handleReset"
/>

<!-- fields 配置 -->
fields: [
  {
    type: 'input',
    label: '关键字',
    dataField: 'keyword'
  }
]

<!-- commands 配置 -->
commands: [
  {
    text: '查询',
    command: 'handleFilter',
    elementProps: { type: 'primary' }
  }
]
```

### 日期格式

使用 dayjs 格式：`YYYY-MM-DD HH:mm:ss`

---

## 典型页面结构

#### 列表页（List.vue）

```vue
<template>
  <div class="page-container">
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
      table-tag="xxx-list"
      :loading="loading"
      :dataSource="tableData"
      :columns="columns"
      :pagination="pagination"
      :addCommand="{ text: '新增', command: 'add' }"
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
  name: 'XxxList',
  data() {
    return {
      loading: false,
      queryForm: {},
      tableData: [],
      pagination: {
        pageIndex: 1,
        pageSize: 20,
        total: 0
      }
    };
  },
  computed: {
    queryFields() {
      return [ /* ... */ ];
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
      return [ /* ... */ ];
    }
  },
  mounted() {
    this.fetchList();
  },
  methods: {
    async fetchList() {
      this.loading = true;
      try {
        const res = await this.$api.getXxxList({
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
      this.$router.push({ name: 'XxxEdit' });
    },
    handleEdit(row) {
      this.$router.push({ name: 'XxxEdit', params: { id: row.id } });
    },
    async handleDelete(row) {
      await this.$confirm('确认删除?', '提示', { type: 'warning' });
      await this.$api.deleteXxx(row.id);
      this.$message.success('删除成功');
      this.fetchList();
    }
  }
};
</script>
```

#### 编辑页（Edit.vue）

```vue
<template>
  <div class="page-container">
    <ca-common-form
      ref="form"
      :model="formData"
      :fields="fields"
      :rowFieldsCount="2"
      :elementProps="{ labelWidth: '120px' }"
    />

    <div class="form-footer">
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="handleSubmit">提交</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'XxxEdit',
  data() {
    return {
      formData: {}
    };
  },
  computed: {
    fields() {
      return [ /* ... */ ];
    },
    isEdit() {
      return !!this.$route.params.id;
    }
  },
  async mounted() {
    if (this.isEdit) {
      await this.fetchDetail();
    }
  },
  methods: {
    async fetchDetail() {
      const res = await this.$api.getXxxDetail(this.$route.params.id);
      this.formData = res.data;
    },
    async handleSubmit() {
      const valid = await new Promise((resolve) => {
        this.$refs.form.$refs.form.validate((status) => resolve(status));
      });
      if (!valid) return;

      if (this.isEdit) {
        await this.$api.updateXxx(this.formData);
      } else {
        await this.$api.createXxx(this.formData);
      }

      this.$message.success('保存成功');
      this.$router.back();
    },
    handleCancel() {
      this.$router.back();
    }
  }
};
</script>
```

#### 详情页（Detail.vue）

```vue
<template>
  <div class="page-container">
    <ca-common-desc
      title="详情信息"
      :model="detailData"
      :fields="fields"
      :rowFieldsCount="2"
    />

    <div class="form-footer">
      <el-button @click="$router.back()">返回</el-button>
      <el-button type="primary" @click="handleEdit">编辑</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'XxxDetail',
  data() {
    return {
      detailData: {}
    };
  },
  computed: {
    fields() {
      return [ /* ... */ ];
    }
  },
  mounted() {
    this.fetchDetail();
  },
  methods: {
    async fetchDetail() {
      const res = await this.$api.getXxxDetail(this.$route.params.id);
      this.detailData = res.data;
    },
    handleEdit() {
      this.$router.push({ name: 'XxxEdit', params: { id: this.$route.params.id } });
    }
  }
};
</script>
```

---

## 完整文档

详见：`CASTOR-UI-GUIDE.md`
