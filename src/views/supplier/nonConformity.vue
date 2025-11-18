<script setup lang="ts">
import { ref } from "vue";
import { ElMessageBox } from "element-plus";
import { MoreFilled } from "@element-plus/icons-vue";
import type { TimelineItemProps } from "element-plus";
interface ActivityType extends Partial<TimelineItemProps> {
  content: string;
}
defineOptions({
  // name 作为一种规范最好必须写上并且和路由的name保持一致
  name: "NonConformity"
});
const tableData = [
  {
    nonConformity: "Non Conformity description",
    ID: "78543",
    type: "Type A",
    supplierName: "Supplier A"
  },
  {
    nonConformity: "Non Conformity description",
    ID: "78544",
    type: "Type B",
    supplierName: "Supplier B"
  },
  {
    nonConformity: "Non Conformity description",
    ID: "78545",
    type: "Type C",
    supplierName: "Supplier C"
  },
  {
    nonConformity: "Non Conformity description",
    ID: "78546",
    type: "Type D",
    supplierName: "Supplier D"
  }
];
const typeOptions = [
  {
    value: 1,
    label: "Type A"
  },
  {
    value: 2,
    label: "Type B"
  },
  {
    value: 3,
    label: "Type C"
  },
  {
    value: 4,
    label: "Type D"
  }
];
const dialogVisible = ref(false);
const isNeed8D = ref<any>("0");
const typeValue = ref(1);

const handleClose = (done: () => void) => {
  // ElMessageBox.confirm("Are you sure to close this dialog?")
  //   .then(() => {
  //     done();
  //   })
  //   .catch(() => {
  //     // catch error
  //   });
};
</script>

<template>
  <div>
    <el-card shadow="never">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="Non Conformity Number">
            <el-input />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-button type="primary">Search</el-button>
        </el-col>
      </el-row>
    </el-card>
    <el-card shadow="never">
      <el-table :data="tableData" style="width: 100%" border stripe>
        <el-table-column fixed type="selection" width="55" />
        <el-table-column fixed prop="ID" label="ID" width="150" sortable />
        <el-table-column
          prop="nonConformity"
          label="Non Conformity"
          width="auto"
          sortable
        />
        <el-table-column
          prop="type"
          label="Non Conformity Type"
          width="auto"
          sortable
        />
        <el-table-column
          prop="supplierName"
          label="Supplier Name"
          width="auto"
          sortable
        />
        <el-table-column label="Operations" fixed="right" min-width="150">
          <template #default>
            <el-button
              link
              type="primary"
              size="small"
              @click="dialogVisible = true"
            >
              Details
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <el-dialog
      v-model="dialogVisible"
      title="Non Conformity Details"
      width="70%"
    >
      <div class="template">
        <!-- <h3 class="template-title">Audit info​</h3> -->
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="ID:">78543</el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Supplier Name:">Supplier A</el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Type:">
              <el-select
                v-model="typeValue"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in typeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Non Conformity Description:">
              <el-input type="textarea" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Is Need 8D Report:">
              <el-radio-group v-model="isNeed8D">
                <el-radio value="1" size="large">Yes</el-radio>
                <el-radio value="0" size="large">No</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="isNeed8D === '1'" :gutter="20">
          <el-col :span="6">
            <el-upload
              ref="uploadRef"
              class="upload-demo"
              action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
              :auto-upload="false"
            >
              <template #trigger>
                <el-button type="primary">upload file</el-button>
              </template>

              <!-- <el-button class="ml-3" type="success" @click="submitUpload">
              upload to server
            </el-button> -->

              <template #tip>
                <div class="el-upload__tip">
                  jpg/png files with a size less than 500kb
                </div>
              </template>
            </el-upload>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">Cancel</el-button>
          <el-button type="primary" @click="dialogVisible = false">
            Save
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<style lang="scss" scoped>
.el-card {
  margin-bottom: 20px;
}
.template-title {
  border-left: 4px solid #409eff;
  padding-left: 10px;
  margin-bottom: 10px;
}
:deep(.el-collapse-item__content) {
  padding: 40px;
}
</style>
