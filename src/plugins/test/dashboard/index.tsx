import { defineDashboardExtension } from "@vendure/dashboard";
import { testBlock } from "./test-block";

defineDashboardExtension({
  navSections: [],
  routes: [],
  // The following extension points are only listed here
  // to give you an idea of all the ways that the Dashboard
  // can be extended. Feel free to delete any that you don't need.
  pageBlocks: [testBlock],
  actionBarItems: [],
  alerts: [],
  widgets: [],
  customFormComponents: {},
  dataTables: [],
  detailForms: [],
  login: {},
  historyEntries: [],
});
