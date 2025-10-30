import Vue from 'vue';
import { ElTable, ElTableColumn } from 'element-ui/types/table';

// 声明模块
declare module '@polarwin/castor-ui' {
  export function install(vue: typeof Vue, options?: InstallOptions): void;

  export interface InstallOptions {
    pageSizeList?: number[];
  }

  // 导出所有组件
  export const CommonTable: typeof CaCommonTable;
  export const CommonForm: typeof CaCommonForm;
  export const CommonQuery: typeof CaCommonQuery;
  export const CommonDesc: typeof CaCommonDesc;
  export const EditTable: typeof CaEditTable;
  export const ReportTable: typeof CaReportTable;
  export const TreeEditTable: typeof CaTreeEditTable;
}

// CommonTable 组件类型定义
export declare class CaCommonTable extends Vue {
  /** 表格加载状态 */
  loading?: boolean;

  /** 表格标题 */
  title?: string;

  /** 表格提示信息 */
  tips?: {
    title: string;
    elementProps?: object;
  };

  /** 表格数据源 */
  dataSource: any[];

  /** 表格列配置 */
  columns: TableColumn[];

  /** 分页配置 */
  pagination?: Pagination;

  /** 添加按钮配置 */
  addCommand?: Command;

  /** 自定义操作按钮组 */
  customCommands?: Command[];

  /** 设置区操作按钮 */
  settingCommands?: Command[];

  /** 刷新表格数据的函数 */
  getList?: () => void;

  /** 自定义组件映射 */
  customComponents?: Record<string, any>;

  /** 表格标识，用于缓存列配置 */
  tableTag?: string;

  /** Element UI Table 原生属性 */
  elementProps?: Partial<ElTable>;

  /** 扩展属性 */
  extendProps?: {
    /** 是否缓存列配置 */
    cacheConfigColumns?: boolean;
    /** 是否显示刷新按钮 */
    showRefresh?: boolean;
    /** 是否显示列配置按钮 */
    showColumnConfig?: boolean;
    [key: string]: any;
  };

  // 事件
  $emit(event: 'refresh'): this;
  $emit(event: 'page-change', pagination: Pagination): this;
  $emit(event: 'selection-change', selection: any[]): this;
  $emit(event: 'sort-change', args: { column: any; prop: string; order: string }): this;
  $emit(event: 'row-click', row: any, column: any, event: Event): this;
  $emit(event: 'row-dblclick', row: any, column: any, event: Event): this;
  $emit(event: 'cell-click', row: any, column: any, cell: any, event: Event): this;
  $emit(event: 'cell-dblclick', row: any, column: any, cell: any, event: Event): this;
  $emit(event: string, ...args: any[]): this;

  // 方法（通过 $refs.table 访问 el-table 的方法）
  /** 清空多选 */
  clearSelection(): void;

  /** 切换某一行的选中状态 */
  toggleRowSelection(row: any, selected?: boolean): void;

  /** 切换所有行的选中状态 */
  toggleAllSelection(): void;
}

// CommonForm 组件类型定义
export declare class CaCommonForm extends Vue {
  /** 表单加载状态 */
  loading?: boolean;

  /** 操作类型：add-新增 | edit-编辑 | view-查看 */
  operateType?: 'add' | 'edit' | 'view';

  /** 每行显示的字段数量 */
  rowFieldsCount?: number;

  /** 表单数据模型 */
  model: Record<string, any>;

  /** 表单配置项 */
  fields: FormItem[];

  /** 表单底部按钮配置 */
  commands?: Command[];

  /** 表单顶部右侧按钮配置 */
  customCommands?: Command[];

  /** 自定义组件映射 */
  customComponents?: Record<string, any>;

  /** Element UI Form 原生属性 */
  elementProps?: {
    inline?: boolean;
    labelWidth?: string;
    labelPosition?: 'left' | 'right' | 'top';
    size?: 'medium' | 'small' | 'mini';
    disabled?: boolean;
    [key: string]: any;
  };

  // 事件
  $emit(event: string, ...args: any[]): this;

  // 方法
  /** 验证表单 */
  validate(): Promise<boolean>;

  /** 验证指定字段 */
  validateField(props: string | string[]): Promise<boolean>;

  /** 重置表单 */
  resetFields(): void;

  /** 清空验证信息 */
  clearValidate(props?: string | string[]): void;
}

// CommonQuery 组件类型定义
export declare class CaCommonQuery extends Vue {
  /** 表单 ID */
  formId?: string;

  /** 查询表单加载状态 */
  loading?: boolean;

  /** 查询项最大宽度 */
  maxFieldWidth?: number;

  /** 按钮区域浮动方向 */
  commandsFloat?: 'left' | 'right';

  /** 查询表单数据模型 */
  model: Record<string, any>;

  /** 查询项配置 */
  fields: QueryItem[];

  /** 查询按钮配置 */
  commands?: Command[];

  /** 动态字段显示位置 */
  dynamicFieldsPosition?: 'start' | 'end';

  /** 默认选中的动态字段 */
  defaultCheckedKeys?: string[];

  /** 导出下拉配置 */
  downloadOpt?: {
    loading?: boolean;
    options?: Command[];
    elementProps?: object;
  };

  /** Element UI Form 原生属性 */
  elementProps?: {
    labelWidth?: string;
    [key: string]: any;
  };

  /** 固定行数（为0时自动计算） */
  fixedRowCount?: number;

  // 事件
  $emit(event: string, ...args: any[]): this;
}

// CommonDesc 组件类型定义
export declare class CaCommonDesc extends Vue {
  /** 描述列表加载状态 */
  loading?: boolean;

  /** 每行显示的字段数量 */
  rowFieldsCount?: number;

  /** 标题 */
  title?: string;

  /** 描述列表数据 */
  model: Record<string, any>;

  /** 描述项配置 */
  fields: DescItem[];

  /** 按钮配置 */
  commands?: Command[];

  /** 自定义按钮配置 */
  customCommands?: Command[];

  /** 自定义组件映射 */
  customComponents?: Record<string, any>;

  /** Element UI Descriptions 原生属性 */
  elementProps?: object;

  // 事件
  $emit(event: string, ...args: any[]): this;
}

// EditTable 组件类型定义
export declare class CaEditTable extends Vue {
  /** 编辑触发模式：manual-手动 | auto-自动 */
  editTriggerMode?: 'manual' | 'auto';

  /** 表格加载状态 */
  loading?: boolean;

  /** 表格标题 */
  title?: string;

  /** 表格数据源 */
  dataSource: any[];

  /** 表格列配置 */
  columns: EditTableColumn[];

  /** 分页配置 */
  pagination?: Pagination;

  /** 添加按钮配置 */
  addCommand?: Command;

  /** 编辑按钮配置 */
  editCommand?: Command;

  /** 保存按钮配置 */
  saveCommand?: Command;

  /** 是否在表格内部添加行 */
  addInside?: boolean;

  /** 内部添加行的位置：beforeFirst-第一行之前 | afterLast-最后一行之后 */
  addInsidePosition?: 'beforeFirst' | 'afterLast';

  /** 自定义操作按钮组 */
  customCommands?: Command[];

  /** 表格底部附加内容 */
  appendContent?: string;

  /** 刷新表格数据的函数 */
  getList?: () => void;

  /** 自定义组件映射 */
  customComponents?: Record<string, any>;

  /** Element UI Table 原生属性 */
  elementProps?: object;

  // 事件
  $emit(event: 'add'): this;
  $emit(event: 'edit', row: any): this;
  $emit(event: 'save', row: any): this;
  $emit(event: 'delete', row: any, index: number): this;
  $emit(event: 'cell-change', row: any, field: string, value: any): this;
  $emit(event: string, ...args: any[]): this;

  // 方法
  /** 验证表格数据 */
  validate(): Promise<boolean>;
}

// ReportTable 组件类型定义
export declare class CaReportTable extends Vue {
  /** 表格加载状态 */
  loading?: boolean;

  /** 表格数据源 */
  dataSource: any[];

  /** 表格列配置 */
  columns: TableColumn[];

  /** 分页配置 */
  pagination?: Pagination;

  /** 添加按钮配置 */
  addCommand?: Command;

  /** 自定义操作按钮组 */
  customCommands?: Command[];

  /** 刷新表格数据的函数 */
  getList?: () => void;

  /** 自定义组件映射 */
  customComponents?: Record<string, any>;

  /** 动态显示的字段 */
  dynamicFields?: string[];

  /** Element UI Table 原生属性 */
  elementProps?: object;

  // 事件
  $emit(event: 'selection-change', selection: any[]): this;
  $emit(event: 'sort-change', args: { column: any; prop: string; order: string }): this;
  $emit(event: 'row-click', row: any, column: any, event: Event): this;
  $emit(event: 'page-change', pagination: Pagination): this;
  $emit(event: string, ...args: any[]): this;
}

// TreeEditTable 组件类型定义
export declare class CaTreeEditTable extends Vue {
  /** 编辑触发模式：manual-手动 | auto-自动 */
  editTriggerMode?: 'manual' | 'auto';

  /** 表格加载状态 */
  loading?: boolean;

  /** 树形表格数据源 */
  dataSource: any[];

  /** 表格列配置 */
  columns: EditTableColumn[];

  /** 是否在表格内部添加行 */
  addInside?: boolean;

  /** 内部添加行的位置：beforeFirst-第一行之前 | afterLast-最后一行之后 */
  addInsidePosition?: 'beforeFirst' | 'afterLast';

  /** 添加按钮配置 */
  addCommand?: Command;

  /** 编辑按钮配置 */
  editCommand?: Command;

  /** 保存按钮配置 */
  saveCommand?: Command;

  /** 表格底部附加内容 */
  appendContent?: string;

  /** Element UI Table 原生属性 */
  elementProps?: object;

  // 事件
  $emit(event: 'add'): this;
  $emit(event: 'edit', row: any): this;
  $emit(event: 'save', row: any): this;
  $emit(event: 'delete', row: any): this;
  $emit(event: 'cell-change', row: any, field: string, value: any): this;
  $emit(event: string, ...args: any[]): this;

  // 方法
  /** 验证表格数据 */
  validate(): Promise<boolean>;

  /** 添加子节点 */
  addSubRow(parentRow: any, index: number): void;
}

// 类型定义接口
export interface TableColumn {
  /** 列类型: default | index | selection | expand | date | link | image | switch | operation */
  type: 'default' | 'index' | 'selection' | 'expand' | 'date' | 'link' | 'image' | 'switch' | 'operation' | string;

  /** 列标签 */
  label: string;

  /** 数据字段名 */
  dataField: string;

  /** 数据模板（支持插槽） */
  dataTemplate?: string;

  /** Element UI TableColumn 原生属性 */
  elementProps?: {
    width?: string | number;
    minWidth?: string | number;
    fixed?: boolean | 'left' | 'right';
    align?: 'left' | 'center' | 'right';
    sortable?: boolean | 'custom';
    [key: string]: any;
  };

  /** 扩展属性 */
  extendProps?: {
    /** 日期格式化 */
    format?: string;
    /** 操作按钮配置 */
    buttons?: OperationButton[];
    /** 是否可见 */
    visible?: boolean | ((row: any) => boolean);
    [key: string]: any;
  };
}

export interface EditTableColumn extends TableColumn {
  /** 编辑类型: input | select | date | number | switch | custom */
  editType?: 'input' | 'select' | 'date' | 'number' | 'switch' | 'custom' | string;

  /** 编辑组件属性 */
  editProps?: {
    placeholder?: string;
    disabled?: boolean | ((row: any) => boolean);
    options?: Array<{ label: string; value: any }>;
    [key: string]: any;
  };

  /** 是否必填 */
  required?: boolean;

  /** 验证规则 */
  rules?: any[];
}

export interface FormItem {
  /** 表单项类型: input | select | date | number | switch | radio | checkbox | custom */
  type: 'input' | 'select' | 'date' | 'number' | 'switch' | 'radio' | 'checkbox' | 'custom' | string;

  /** 表单项标签 */
  label: string;

  /** 表单字段名 */
  dataField: string;

  /** 占据列数 */
  columnSpan?: number;

  /** 禁用验证函数 */
  disableValidator?: (model: any) => boolean;

  /** 可见性验证函数 */
  visibleValidator?: (model: any) => boolean;

  /** Element UI 组件原生属性 */
  elementProps?: {
    placeholder?: string;
    disabled?: boolean;
    clearable?: boolean;
    [key: string]: any;
  };

  /** 扩展属性 */
  extendProps?: {
    /** 下拉选项 */
    options?: Array<{ label: string; value: any }>;
    /** 日期格式 */
    format?: string;
    /** 自定义组件名 */
    component?: string;
    [key: string]: any;
  };

  /** 验证规则 */
  rules?: any[];

  /** 值变化回调 */
  onChange?: (value: any, model: any) => void;
}

export interface QueryItem {
  /** 查询项类型: input | select | date | number | switch | radio | checkbox | custom */
  type: 'input' | 'select' | 'date' | 'number' | 'switch' | 'radio' | 'checkbox' | 'custom' | string;

  /** 查询项标签 */
  label: string;

  /** 查询字段名 */
  dataField: string;

  /** 占据列数 */
  columnSpan?: number;

  /** 显示类型：static-静态显示 | dynamic-动态显示（需筛选） */
  showType?: 'static' | 'dynamic';

  /** 禁用验证函数 */
  disableValidator?: (model: any) => boolean;

  /** 可见性验证函数 */
  visibleValidator?: (model: any) => boolean;

  /** Element UI 组件原生属性 */
  elementProps?: {
    placeholder?: string;
    disabled?: boolean;
    clearable?: boolean;
    [key: string]: any;
  };

  /** 扩展属性 */
  extendProps?: {
    /** 下拉选项 */
    options?: Array<{ label: string; value: any }>;
    /** 日期格式 */
    format?: string;
    [key: string]: any;
  };
}

export interface DescItem {
  /** 描述项类型 */
  type?: string;

  /** 描述项标签 */
  label: string;

  /** 数据字段名 */
  dataField?: string;

  /** 占据列数 */
  span?: number;

  /** 可见性验证函数 */
  visibleValidator?: (model: any) => boolean;

  /** Element UI DescriptionsItem 原生属性 */
  elementProps?: {
    labelStyle?: object;
    contentStyle?: object;
    [key: string]: any;
  };

  /** 扩展属性 */
  extendProps?: {
    /** 日期格式 */
    format?: string;
    /** 自定义组件名 */
    component?: string;
    /** 命令事件名 */
    command?: string;
    [key: string]: any;
  };
}

export interface Pagination {
  /** 当前页码 */
  pageIndex: number;

  /** 每页条数 */
  pageSize: number;

  /** 总条数 */
  total?: number;

  /** 分页类型: normal | bigData */
  type?: 'normal' | 'bigData';

  /** 是否显示分页 */
  showPagination?: boolean;

  /** Element UI Pagination 原生属性 */
  elementProps?: object;
}

export interface Command {
  /** 按钮文本 */
  text: string;

  /** 触发的事件名 */
  command: string;

  /** 是否可见验证函数 */
  visibleValidator?: () => boolean;

  /** 是否禁用验证函数 */
  disableValidator?: (selection?: any[]) => boolean;

  /** Element UI Button 原生属性 */
  elementProps?: {
    type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text';
    size?: 'medium' | 'small' | 'mini';
    icon?: string;
    [key: string]: any;
  };
}

export interface OperationButton {
  /** 按钮文本 */
  text: string;

  /** 按钮类型 */
  type?: 'text' | 'primary' | 'success' | 'warning' | 'danger';

  /** 点击事件 */
  command: string;

  /** 是否可见 */
  visible?: boolean | ((row: any) => boolean);

  /** 是否禁用 */
  disabled?: boolean | ((row: any) => boolean);

  /** Element UI Button 原生属性 */
  elementProps?: object;
}

// Vue 插件声明
declare module 'vue/types/vue' {
  interface Vue {
    $pageSizeList?: number[];
  }
}
