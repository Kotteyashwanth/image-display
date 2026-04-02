sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("project2.controller.View1", {

        onInit: function () {
            var oModel = new JSONModel();
            oModel.loadData(sap.ui.require.toUrl("project2/model/model.json"));
            this.getView().setModel(oModel);
        },

        onShowData: function () {

            // Load invoice data.
            var oInvoiceModel = new JSONModel();
            oInvoiceModel.loadData(sap.ui.require.toUrl("project2/model/invoice.json"));

            this.getView().setModel(oInvoiceModel, "invoice");

            // Show table
            this.byId("invoiceTable").setVisible(true);
        },

      onSubmit: function () {

    MessageToast.show("Form Submitted Successfully!");

    // Hide main content
    this.byId("mainBox").setVisible(false);

    // Set image path
    var sPath = sap.ui.require.toUrl("project2/images/vr.jpg");
        var oImage = this.byId("myImage");
        oImage.setSrc(sPath);

    // Apply CSS class
    oImage.addStyleClass("myColoredImage");
    

    // Show image container
    this.byId("imageBox").setVisible(true);
},
onNavBack: function (){

    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
    oRouter.navTo("RouteView1");
},
onPreviouspage: function () {

    // Hide image
    this.byId("imageBox").setVisible(false);

    // Show form + table again
    this.byId("mainBox").setVisible(true);
},

        onCancel: function () {
            MessageToast.show("Form Cancelled!");
        }

    });
});