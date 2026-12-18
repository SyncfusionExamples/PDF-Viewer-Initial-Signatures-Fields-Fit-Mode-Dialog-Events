import { Component } from '@angular/core';
import { PdfViewerModule, LinkAnnotationService, BookmarkViewService,
         MagnificationService, ThumbnailViewService, ToolbarService,
         NavigationService, TextSearchService, TextSelectionService,
         PrintService, FormDesignerService, FormFieldsService,
         AnnotationService, PageOrganizerService } from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  providers: [ LinkAnnotationService, BookmarkViewService, MagnificationService,
               ThumbnailViewService, ToolbarService, NavigationService,
               TextSearchService, TextSelectionService, PrintService,
               FormDesignerService, FormFieldsService, AnnotationService, PageOrganizerService],
  template: `
  <div style="margin-top: 100px">
    <ejs-pdfviewer
      id="pdfViewer"
      [documentPath]="documentPath"
      [resourceUrl]="resourcesUrl"
      style="height:640px; display:block"
      [signatureFitMode]="signfitMode"
      [initialFitMode]="initialfitMode"
      (signatureDialogCreated)="onSignatureDialogCreated($event)"
      (signatureDialogBeforeOpen)="onSignatureDialogBeforeOpen($event)"
      (signatureDialogAfterOpen)="onSignatureDialogAfterOpen($event)"
      (signatureDialogBeforeClose)="onSignatureDialogBeforeClose($event)"
      (signatureDialogAfterClose)="onSignatureDialogAfterClose($event)"
      (signatureDialogCreateButtonClick)="onSignatureDialogCreateButtonClick($event)"
      (signatureDialogCancelButtonClick)="onSignatureDialogCancelButtonClick($event)"
      (signatureDialogClearButtonClick)="onSignatureDialogClearButtonClick($event)"
      (signatureDialogTabChange)="onSignatureDialogTabChange($event)">
    </ejs-pdfviewer>
    </div>
  `
})
export class App {
  public documentPath: string =
    'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';
  public resourcesUrl: string =
    'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib';
  public signfitMode = "Default";
  public initialfitMode = "Stretch";
  // 1. Dialog Created
    public onSignatureDialogCreated(args: any): void {
        console.log('signatureDialogCreated:', args);
    }
 
    // 2. Before Open
    public onSignatureDialogBeforeOpen(args: any): void {
        console.log('signatureDialogBeforeOpen:', args);
        // args.cancel = true;
    }
 
    // 3. After Open
    public onSignatureDialogAfterOpen(args: any): void {
        console.log('signatureDialogAfterOpen:', args);
    }
 
    // 4. Before Close
    public onSignatureDialogBeforeClose(args: any): void {
        console.log('signatureDialogBeforeClose:', args);
        // args.cancel = true;
    }
 
    // 5. After Close
    public onSignatureDialogAfterClose(args: any): void {
        console.log('signatureDialogAfterClose:', args);
    }
 
    // 6. Create Button Click
    public onSignatureDialogCreateButtonClick(args: any): void {
        console.log('signatureDialogCreateButtonClick:', args);
        // args.cancel = true;
    }
 
    // 7. Cancel Button Click
    public onSignatureDialogCancelButtonClick(args: any): void {
        console.log('signatureDialogCancelButtonClick:', args);
        // args.cancel = true;
    }
 
    // 8. Clear Button Click
    public onSignatureDialogClearButtonClick(args: any): void {
        console.log('signatureDialogClearButtonClick:', args);
        // args.cancel = true;
    }
 
    // 9. Tab Change
    public onSignatureDialogTabChange(args: any): void {
        console.log('signatureDialogTabChange:', args);
        console.log('Previous Tab:', args.previousTab);
        console.log('Current Tab:', args.currentTab);
        // args.cancel = true;
    }
}