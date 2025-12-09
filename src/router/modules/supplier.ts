import { $t } from "@/plugins/i18n";
import { supplier } from "@/router/enums";

export default {
  path: "/supplier",
  redirect: "/supplier/index",
  meta: {
    icon: "material-symbols:article-person",
    title: $t("menus.pureSupplierQualityModule"),
    rank: supplier,
    showLink: true
  },
  children: [
    {
      path: "/supplier/index",
      name: "Supplier",
      component: () => import("@/views/supplier/index.vue"),
      meta: {
        title: $t("menus.pureSupplierAudit"),
        // 通过设置showParent为true，显示父级d
        // showParent: true,
        roles: ["admin"]
      }
    },
    {
      path: "/supplier/ppap",
      name: "PPAP",
      component: () => import("@/views/supplier/ppap.vue"),
      meta: {
        title: "PPAP",
        roles: ["admin"]
      }
    },
    {
      path: "/supplier/diviationRequest",
      name: "DiviationRequest",
      component: () => import("@/views/supplier/diviationRequest.vue"),
      meta: {
        title: "Diviation Request",
        roles: ["admin"]
      }
    },
    {
      path: "/supplier/nonConformity",
      name: "NonConformity",
      component: () => import("@/views/supplier/nonConformity.vue"),
      meta: {
        title: "Non Conformity Handling",
        roles: ["admin"]
      }
    },
    {
      path: "/supplier/supplierEvaluation",
      name: "SupplierEvaluation",
      component: () => import("@/views/supplier/supplierEvaluation.vue"),
      meta: {
        title: "Supplier Evaluation",
        roles: ["admin"]
      }
    }
  ]
} satisfies RouteConfigsTable;
