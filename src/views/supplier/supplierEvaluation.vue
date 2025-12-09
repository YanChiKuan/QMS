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
  name: "SupplierEvaluation"
});
const tableData = [
  {
    supplierID: "010011",
    supplierName: "Supplier A"
  },
  {
    supplierID: "010012",
    supplierName: "Supplier B",
    score: 500
  },
  {
    supplierID: "010013",
    supplierName: "Supplier C"
  },
  {
    supplierID: "010014",
    supplierName: "Supplier D"
  }
];
const actionValue = ref(2);
const dialogVisible = ref(false);
const auditScore = ref<Number>();
const ppapScore = ref<Number>();
const eightdScore = ref<Number>();
const sppmScore = ref<Number>();
const sotd = ref<Number>();
const firstArticaleResult = ref<string>("");
const contractResult = ref<string>("");
const financialResult = ref<string>("");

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
          <el-form-item label="Supplier Name">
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
        <el-table-column
          fixed
          prop="supplierID"
          label="Supplier ID"
          width="150"
          sortable
        />
        <el-table-column
          prop="supplierName"
          label="Supplier Name"
          width="150"
          sortable
        />
        <el-table-column prop="score" label="Score" width="150" sortable />

        <el-table-column label="Operations" fixed="right" min-width="150">
          <template #default>
            <el-button
              link
              type="primary"
              size="small"
              @click="dialogVisible = true"
            >
              Evaluate
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <el-dialog v-model="dialogVisible" title="Supplier Evaluation" width="70%">
      <div class="template">
        <!-- <h3 class="template-title">Audit result</h3> -->
        <el-form label-width="150px">
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="Audit Score:">
                <el-input-number
                  v-model="auditScore"
                  :min="0"
                  :max="100"
                  placeholder="0-100"
                  @change="handleChange"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="Audit:">
                <el-link type="primary">Audit file name 20225</el-link>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="PPAP Score:">
                <el-input-number
                  v-model="ppapScore"
                  :min="0"
                  :max="100"
                  placeholder="0-100"
                  @change="handleChange"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="PPAP:">
                <el-link type="primary">PPAP file name 20225</el-link>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="8D Score:">
                <el-input-number
                  v-model="eightdScore"
                  :min="0"
                  :max="100"
                  placeholder="0-100"
                  @change="handleChange"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="8D:">
                <el-link type="primary">8D file name 20225</el-link>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="First article Is OK:">
                <el-select v-model="firstArticaleResult" style="width: 150px">
                  <el-option label="OK" value="1" />
                  <el-option label="NOK" value="0" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="First article result:">
                <el-link type="primary">First article file name 20225</el-link>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="SPPM Score:">
                <el-input-number
                  v-model="sppmScore"
                  :min="100"
                  :max="500"
                  placeholder="100-500"
                  @change="handleChange"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="SPPM:">
                <el-link type="primary">SPPM file name 20225</el-link>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="SOTD:">
                <el-input-number
                  v-model="sotd"
                  :min="0"
                  :max="15"
                  placeholder="0-15"
                  @change="handleChange"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="SOTD:">
                <el-link type="primary">SOTD file name 20225</el-link>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="Contract Y/N:">
                <el-select v-model="contractResult" style="width: 150px">
                  <el-option label="Yes" value="1" />
                  <el-option label="No" value="0" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="Contract Info:">
                <el-link type="primary">Contract Info file name 20225</el-link>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="Financial Is OK:">
                <el-select v-model="financialResult" style="width: 150px">
                  <el-option label="OK" value="1" />
                  <el-option label="NOK" value="0" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="Financial Liability:">
                <el-link type="primary">Financial Liability file</el-link>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="Total Score:">
                <el-tag type="primary">818</el-tag>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="" />
            </el-col>
          </el-row>
        </el-form>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">Cancel</el-button>
          <el-button
            v-if="actionValue == 1"
            type="primary"
            @click="dialogVisible = false"
          >
            Send to Supplier
          </el-button>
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
