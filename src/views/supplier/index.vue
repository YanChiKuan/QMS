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
  name: "Supplier"
});
const tableData = [
  {
    supplierName: "Supplier A",
    salesNumber: "78543",
    claimTitle: "California",
    factoryName: "Los Angeles",
    ticketStatus: "Under Investigation",
    ticketOwner: "Cassie",
    ticketProcessor: "Tommy",
    defectCode: "0100234",
    ticketPriority: "Low",
    customerName: "Gary",
    contractNumber: "4734783",
    materialCost: "100.00",
    labourCost: "200.00",
    customerAddress: "No. 189, Grove St, Los Angeles",
    totalTicketCost: "400.00",
    transportationCost: "500.00"
  },
  {
    supplierName: "Supplier B",
    salesNumber: "78543",
    claimTitle: "California",
    factoryName: "Los Angeles",
    ticketStatus: "Completed",
    ticketOwner: "Cassie",
    ticketProcessor: "Tommy",
    defectCode: "0100234",
    ticketPriority: "medium",
    customerName: "Gary",
    contractNumber: "4734783",
    materialCost: "100.00",
    labourCost: "200.00",
    customerAddress: "No. 189, Grove St, Los Angeles",
    totalTicketCost: "400.00",
    transportationCost: "500.00"
  },
  {
    supplierName: "Supplier C",
    salesNumber: "78543",
    claimTitle: "California",
    factoryName: "Los Angeles",
    ticketStatus: "Completed",
    ticketOwner: "Cassie",
    ticketProcessor: "Tommy",
    defectCode: "0100234",
    ticketPriority: "medium",
    customerName: "Gary",
    contractNumber: "4734783",
    materialCost: "100.00",
    labourCost: "200.00",
    customerAddress: "No. 189, Grove St, Los Angeles",
    totalTicketCost: "400.00",
    transportationCost: "500.00"
  },
  {
    supplierName: "Supplier D",
    salesNumber: "78543",
    claimTitle: "California",
    factoryName: "Los Angeles",
    ticketStatus: "Completed",
    ticketOwner: "Cassie",
    ticketProcessor: "Tommy",
    defectCode: "0100234",
    ticketPriority: "medium",
    customerName: "Gary",
    contractNumber: "4734783",
    materialCost: "100.00",
    labourCost: "200.00",
    customerAddress: "No. 189, Grove St, Los Angeles",
    totalTicketCost: "400.00",
    transportationCost: "500.00"
  },
  {
    supplierName: "Supplier E",
    salesNumber: "78543",
    claimTitle: "California",
    factoryName: "Los Angeles",
    ticketStatus: "Completed",
    ticketOwner: "Cassie",
    ticketProcessor: "Tommy",
    defectCode: "0100234",
    ticketPriority: "medium",
    customerName: "Gary",
    contractNumber: "4734783",
    materialCost: "100.00",
    labourCost: "200.00",
    customerAddress: "No. 189, Grove St, Los Angeles",
    totalTicketCost: "400.00",
    transportationCost: "500.00"
  },
  {
    supplierName: "Supplier F",
    salesNumber: "78543",
    claimTitle: "California",
    factoryName: "Los Angeles",
    ticketStatus: "Completed",
    ticketOwner: "Cassie",
    ticketProcessor: "Tommy",
    defectCode: "0100234",
    ticketPriority: "medium",
    customerName: "Gary",
    contractNumber: "4734783",
    materialCost: "100.00",
    labourCost: "200.00",
    customerAddress: "No. 189, Grove St, Los Angeles",
    totalTicketCost: "400.00",
    transportationCost: "500.00"
  },
  {
    supplierName: "Supplier G",
    salesNumber: "78543",
    claimTitle: "California",
    factoryName: "Los Angeles",
    ticketStatus: "Completed",
    ticketOwner: "Cassie",
    ticketProcessor: "Tommy",
    defectCode: "0100234",
    ticketPriority: "medium",
    customerName: "Gary",
    contractNumber: "4734783",
    materialCost: "100.00",
    labourCost: "200.00",
    customerAddress: "No. 189, Grove St, Los Angeles",
    totalTicketCost: "400.00",
    transportationCost: "500.00"
  },
  {
    supplierName: "Supplier H",
    salesNumber: "78543",
    claimTitle: "California",
    factoryName: "Los Angeles",
    ticketStatus: "Completed",
    ticketOwner: "Cassie",
    ticketProcessor: "Tommy",
    defectCode: "0100234",
    ticketPriority: "medium",
    customerName: "Gary",
    contractNumber: "4734783",
    materialCost: "100.00",
    labourCost: "200.00",
    customerAddress: "No. 189, Grove St, Los Angeles",
    totalTicketCost: "400.00",
    transportationCost: "500.00"
  }
];
const supplierValue = ref("");
const auditTypeValue = ref("1");
const reoccurrenceValue = ref("1");
const actionValue = ref(2);
const actionOptions = [
  {
    value: 1,
    label: "Yes"
  },
  {
    value: 2,
    label: "No"
  }
];
const activities: ActivityType[] = [
  {
    content: "Ticket opened",
    timestamp: "2018-04-12 20:46",
    size: "large",
    type: "primary",
    icon: MoreFilled
  },
  {
    content: "Assign to TeamA",
    timestamp: "2018-04-03 20:46",
    color: "#0bbd87"
  },
  {
    content: "Team A Back to Assigner",
    timestamp: "2018-04-03 20:46",
    size: "large"
  },
  {
    content: "Assign to TeamB",
    timestamp: "2018-04-03 20:46",
    type: "primary",
    hollow: true
  },
  {
    content: "Team B Back to Assigner",
    timestamp: "2018-04-03 20:46"
  }
];
const supplierOptions = [
  {
    value: "1",
    label: "Supplier A"
  },
  {
    value: "2",
    label: "Supplier B"
  },
  {
    value: "3",
    label: "Supplier C"
  },
  {
    value: "4",
    label: "Supplier D"
  }
];
const auditTypeOptions = [
  {
    value: "1",
    label: "New supplier"
  },
  {
    value: "2",
    label: "Reoccurring"
  },
  {
    value: "3",
    label: "Not planned"
  },
  {
    value: "4",
    label: "Self-assessment"
  }
];
const reoccurrenceOptions = [
  {
    value: "1",
    label: "1 year"
  },
  {
    value: "2",
    label: "3 year"
  },
  {
    value: "3",
    label: "5 year"
  }
];
const dialogVisible = ref(false);
const assignDialogVisible = ref(false);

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
          <el-form-item label="Sales Number">
            <el-input />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="Factory Name">
            <el-input />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-button type="primary">Search</el-button>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="6">
          <el-button type="primary" @click="dialogVisible = true"
            >Create</el-button
          >
        </el-col>
      </el-row>
    </el-card>
    <el-card shadow="never">
      <el-table :data="tableData" style="width: 100%" border stripe>
        <el-table-column fixed type="selection" width="55" />
        <el-table-column
          fixed
          prop="supplierName"
          label="Supplier Name"
          width="150"
          sortable
        />
        <el-table-column
          prop="salesNumber"
          label="Sales Number"
          width="150"
          sortable
        />
        <el-table-column
          prop="claimTitle"
          label="Claim Title"
          width="150"
          sortable
        />
        <el-table-column
          prop="factoryName"
          label="Factory Name"
          width="150"
          sortable
        />
        <el-table-column
          prop="ticketStatus"
          label="Ticket Status"
          width="150"
          sortable
        />
        <el-table-column
          prop="ticketOwner"
          label="Ticket Owner"
          width="150"
          sortable
        />
        <el-table-column
          prop="ticketProcessor"
          label="Ticket Processor"
          width="150"
        />
        <el-table-column
          prop="defectCode"
          label="Defect Code"
          width="150"
          sortable
        />
        <el-table-column
          prop="ticketPriority"
          label="Ticket Priority"
          width="150"
          sortable
        />
        <el-table-column
          prop="customerName"
          label="Customer Name"
          width="150"
        />
        <el-table-column
          prop="customerAddress"
          label="Customer Address"
          width="150"
        />
        <el-table-column
          prop="contractNumber"
          label="Contract Number"
          width="150"
        />
        <el-table-column
          prop="materialCost"
          label="Material Cost"
          min-width="150"
        />
        <el-table-column
          prop="labourCost"
          label="Labour Cost"
          min-width="150"
        />
        <el-table-column
          prop="transportationCost"
          label="Transportation Cost"
          min-width="150"
        />
        <el-table-column
          prop="totalTicketCost"
          label="Total Ticket Cost"
          min-width="150"
        />
        <el-table-column label="Operations" fixed="right" min-width="150">
          <template #default>
            <el-button
              link
              type="primary"
              size="small"
              @click="dialogVisible = true"
            >
              Edit
            </el-button>
            <!-- <el-button
              link
              type="primary"
              size="small"
              @click="assignDialogVisible = true"
            >
              Assign
            </el-button> -->
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <el-dialog v-model="dialogVisible" title="Audit Details" width="70%">
      <div class="template">
        <h3 class="template-title">Audit info​</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Audit Type:">
              <el-select
                v-model="auditTypeValue"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in auditTypeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Supplier:">
              <el-select
                v-model="supplierValue"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in supplierOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Reoccurrence:">
              <el-select
                v-model="reoccurrenceValue"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in reoccurrenceOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item v-if="auditTypeValue == '4'" label="Self Evaluate:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Production</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Order reception:"
              ><el-input type="text"
            /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Project documentation receipt:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Organizational preparation:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Site takeover:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Work execution:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="EMS support facilities:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Project handover:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Elimination of deficiencies:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Project closure:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Waste disposal:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Management of technological processes:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Process control:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Manufacturing Control​</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Production planning:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="cooperation/subcontracting:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="SAP system:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Order desk</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Inquiry:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Quotation:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Quotation changes:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Contract draft">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Contract review of comments:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Contract signing:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Contract filing:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Contract changes:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Order processing:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Order control:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Order confirmation:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Order changes:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Purchase</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Purchasing/Ordering:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Supplier evaluation:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Quality</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Quality system audits:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Internal:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Third-party:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Processing of supplier complaints:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Handling of customer complaints:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Continuous improvement:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Dispatching</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Purchasing/Ordering:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Planning and scheduling:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Technology</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Work instructions:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Engineering Change Notice (ECN) process:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Procedures/directives:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Maintenance</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Mechanization:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Vehicles and equipment:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Accident prevention:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Responsibilities:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Further Question</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-button type="primary">Add Further Question </el-button>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Score</h3>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Score:">
              <el-input type="text" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Need action:">
              <el-select
                v-model="actionValue"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in actionOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Comment:">
              <el-input type="textarea" :rows="3" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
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
    <el-dialog v-model="assignDialogVisible" title="Assign" width="40%">
      <div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="Assign to:">
              <el-select
                v-model="teamValue"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in teamOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="assignDialogVisible = false">Cancel</el-button>
          <el-button type="primary" @click="assignDialogVisible = false">
            Submit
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
