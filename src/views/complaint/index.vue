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
  name: "Complaint"
});
const tableData = [
  {
    serialNumber: "010011",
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
    serialNumber: "010011",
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
    serialNumber: "010011",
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
    serialNumber: "010011",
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
    serialNumber: "010011",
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
    serialNumber: "010011",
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
    serialNumber: "010011",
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
    serialNumber: "010011",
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
const responsibilityValue = ref("4");
const priorityValue = ref("1");
const teamValue = ref("2");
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
const responsibilityOptions = [
  {
    value: "1",
    label: "Factory"
  },
  {
    value: "2",
    label: "FRD"
  },
  {
    value: "3",
    label: "Customer"
  },
  {
    value: "4",
    label: "Transportation Company"
  }
];
const priorityOptions = [
  {
    value: "1",
    label: "Low"
  },
  {
    value: "2",
    label: "Medium"
  },
  {
    value: "3",
    label: "High"
  }
];
const teamOptions = [
  {
    value: "1",
    label: "TeamA"
  },
  {
    value: "2",
    label: "TeamB"
  },
  {
    value: "3",
    label: "TeamC"
  }
];
// 工单信息
// '-ticket owner (FRD, sales, final customer namely)
// '-ticket opening date
// '-ticket closing date
// '-ticket status (opened, under investigation, closed)
// '-ticket priority: low, medium, high
// '-ticket processor (factory quality, R&D, marketing, sales, FS, logistics, global quality)
// '-processing time- calculated automatically between open and today/closed date
// 产品信息
// '-factory name/ product line/product name/model number
// '-serial nr of CCR product from SAP production module, have an option to feed is manually as well as now PFI has no SAP
// '-production date
// '-factory warranty period—automatically calculated from production date (SAP)
// '-automatic factory warranty flag: if within 12 month form production date
// '-sales warranty period – retrieve from SAP HANA project module, keep manual option also
// 问题信息
// '-automatically generated unique claim id (running ordinal number)
// '-claim title (free text)
// '-claim reported date
// '-defect code- use same as defined for non-conformities in HANA (send separately)
// '-root cause- use same as defined for non-conformities in HANA (send separately)
// '-root cause comment (free text)
// '-defect description (free text)
// '-complaint free text
// 客户和销售信息
// '-sales order number
// '-customer data: name, address, contact info
// '-contract number (form SAP HANA project module), keep manual option also
// 费用信息
// '-parts list (can retrieve from SAP HANA FS rework order), keep manual option also
// '-cost description (copy from SAP HANA FS rework order),keep manual option also
// '-material cost(copy from SAP HANA FS rework order),keep manual option also
// '-labour cost(copy from SAP HANA FS rework order),keep manual option also
// '-transportation cost(copy from SAP HANA FS rework order),keep manual option also
// '-currency(copy from SAP HANA FS rework order),keep manual option also
// '-total ticket cost(copy from SAP HANA FS rework order),keep manual option also

// '-responsibility: factory/FRD/customer/transportation company
// '-return parts – update automatically form SAP HANA parts return, keep manual option also
// '-field service corrective action (free text)

const dialogVisible = ref(false);
const assignDialogVisible = ref(false);

<<<<<<< HEAD
const active = ref(0);

=======
>>>>>>> 9782389c781cb6e9820e65635dc5b301d504c5b4
const handleClose = (done: () => void) => {
  // ElMessageBox.confirm("Are you sure to close this dialog?")
  //   .then(() => {
  //     done();
  //   })
  //   .catch(() => {
  //     // catch error
  //   });
};
<<<<<<< HEAD
const openDetailDialog = () => {
  active.value = 2;
  dialogVisible.value = true;
};
=======
>>>>>>> 9782389c781cb6e9820e65635dc5b301d504c5b4
</script>

<template>
  <div>
    <el-card shadow="never">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="Serial Number">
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
          <el-form-item label="Ticket Owner">
            <el-input />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="Ticket Processor">
            <el-input />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="Customer Name">
            <el-input />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="Contract Number">
            <el-input />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-button type="primary">Search</el-button>
        </el-col>
      </el-row>
    </el-card>

    <el-row>
      <el-col :span="24">
        <el-card shadow="never">
          <el-table :data="tableData" style="width: 100%" border stripe>
            <el-table-column fixed type="selection" width="55" />
            <el-table-column
              fixed
              prop="serialNumber"
              label="Serial Number"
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
<<<<<<< HEAD
                  @click="openDetailDialog"
=======
                  @click="dialogVisible = true"
>>>>>>> 9782389c781cb6e9820e65635dc5b301d504c5b4
                >
                  Detail
                </el-button>
                <el-button
                  link
                  type="primary"
                  size="small"
                  @click="assignDialogVisible = true"
                  >Assign</el-button
                >
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    <el-dialog v-model="dialogVisible" title="Ticket Details" width="70%">
      <div class="m-auto" style="width: 90%">
<<<<<<< HEAD
        <el-steps style="max-width: 100%" :active="active">
=======
        <el-steps style="max-width: 100%" :active="2">
>>>>>>> 9782389c781cb6e9820e65635dc5b301d504c5b4
          <el-step title="Opened" description="Some description" />
          <el-step title="Under Investigation" description="Some description" />
          <el-step title="Closed" description="Some description" />
        </el-steps>
      </div>
      <br />
      <div class="template">
        <h3 class="template-title">Ticket Info</h3>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="Ticket Owner:">Gary</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Ticket Priority:">
              <el-select
                v-model="priorityValue"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in priorityOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Ticket Processor:">Cassie</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Ticket Opening Date:">10/15/2025</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Ticket Closing Date:" />
          </el-col>
          <el-col :span="6">
            <el-form-item label="Ticket Processing Time:" />
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Customer and Sales Info</h3>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="Sales Warranty Period:">
              <el-input />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Sales Order #:">00123</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Customer Name:">
              Example Customer Name
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Customer Address:">XXX Street</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Customer Contact Info:">
              +00-1462345678
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Contract #:">11543245234234</el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Product Info</h3>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="Factory Name:">Factory Name</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Product Line:">ABC Line</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Product Name:">Product Name</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Model #:">11234</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Serial #:">11234</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Production Date:">10/15/2025</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Factory Warranty Period:">
              10/15/2025
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Factory Warranty Flag:">ABCD</el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Claim Info</h3>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="Claim ID:">11234</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Claim Title:">Claim Title</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Claim Reported Date:">10/15/2025</el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Defect Code:">11234</el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Complaint:">
              <el-input :rows="2" type="textarea" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Defect Description:">
              <el-input :rows="2" type="textarea" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Root Cause:">
              <el-input :rows="2" type="textarea" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Root Cause Comment:">
              <el-input :rows="2" type="textarea" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Cost Info</h3>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="Material Cost:">
              <el-input value="$300,00" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Labour Cost:">
              <el-input value="$300,00" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Transportation Cost:">
              <el-input value="$300,00" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Currency:">
              <el-input value="$300,00" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Total Ticket Cost:">
              <el-input value="$300,00" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Parts List:">
              <el-input value="$300,00" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="Return Parts:">
              <el-input value="$300,00" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Cost Description:">
              <el-input :rows="2" type="textarea" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <div class="template">
        <h3 class="template-title">Responsibility and Action</h3>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="Responsibility:">
              <el-select
                v-model="responsibilityValue"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in responsibilityOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="18">
            <el-form-item label="Field Service Corrective Action:">
              <el-input :rows="2" type="textarea" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <el-collapse expand-icon-position="left">
        <el-collapse-item name="1">
          <template #title>
            <h3>Activities</h3>
          </template>
          <el-timeline style="max-width: 600px">
            <el-timeline-item
              v-for="(activity, index) in activities"
              :key="index"
              :icon="activity.icon"
              :type="activity.type"
              :color="activity.color"
              :size="activity.size"
              :hollow="activity.hollow"
            >
              <el-card>
                <h4>{{ activity.content }}</h4>
                <p>Tom committed {{ activity.timestamp }}</p>
              </el-card>
            </el-timeline-item>
          </el-timeline>
        </el-collapse-item>
      </el-collapse>
      <br />
      <div class="template">
        <h3 class="template-title">Comment</h3>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="">
              <el-input :rows="2" type="textarea" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-upload
              ref="uploadRef"
              class="upload-demo"
              action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
              :auto-upload="false"
            >
              <template #trigger>
                <el-button type="primary">select file</el-button>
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
            Submit
          </el-button>
          <el-button type="primary" @click="dialogVisible = false">
            Return
          </el-button>
          <el-button type="primary" @click="dialogVisible = false">
            Done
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
