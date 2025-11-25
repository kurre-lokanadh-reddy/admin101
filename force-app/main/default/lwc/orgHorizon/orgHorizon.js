import { LightningElement,track } from 'lwc';
import hasAdminPermission1 from "@salesforce/userPermission/ViewSetup";
import hasAdminPermission2 from "@salesforce/userPermission/ManageUsers";
import hasAdminPermission3 from "@salesforce/userPermission/CustomizeApplication";
import hasAdminPermission4 from "@salesforce/userPermission/ModifyMetadata";

import getOrganizationDetails from '@salesforce/apex/OrgOverviewController.getOrganizationDetails';

export default class OrgHorizon extends LightningElement {
    @track currentContent = 'org_overview';
    @track updatedCount = 12;

    currentOrgInfo = undefined;

    hasAllAdminPermission(){
        return hasAdminPermission1 && hasAdminPermission2 && hasAdminPermission3 && hasAdminPermission4;
    }

    connectedCallback(){
        getOrganizationDetails().then(result => {
            this.currentOrgInfo = result;
            console.log('currentOrgInfo',this.currentOrgInfo);
        }).catch(error => {
            this.currentOrgInfo = undefined;
            console.log('error',error);
        });
    }

    handleSelect(event) {
        const selected = event.detail.name;

        if (selected === 'reports_updated') {
            this.updatedCount = 0;
        }

        this.currentContent = selected;
    }
}