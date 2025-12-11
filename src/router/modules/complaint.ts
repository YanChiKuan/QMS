import { $t } from "@/plugins/i18n";
import { complaint } from "@/router/enums";

export default {
  path: "/complaint",
  redirect: "/complaint/index",
  meta: {
    icon: "material-symbols:assignment-globe",
    title: $t("menus.pureComplaintModule"),
    rank: complaint,
    showLink: true
  },
  children: [
    {
      path: "/complaint/index",
      name: "Complaint",
      component: () => import("@/views/complaint/index.vue"),
      meta: {
        title: $t("menus.pureComplaint"),
        // 通过设置showParent为true，显示父级
        showParent: true,
        roles: ["admin"]
      }
    },
    {
      path: "/complaint/effort",
      name: "Effort",
      component: () => import("@/views/complaint/effort.vue"),
      meta: {
<<<<<<< HEAD
        title: "Complaint External",
        roles: ["admin"]
=======
        title: "Complaint Effort",
        roles: ["common"]
>>>>>>> 9782389c781cb6e9820e65635dc5b301d504c5b4
      }
    }
  ]
} satisfies RouteConfigsTable;
