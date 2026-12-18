# Angular PDF Viewer: Initial and Signature Fit Modes and Dialog Events

This sample demonstrates how to configure **initial and signature fit modes** and handle **signature dialog lifecycle and interaction events** using the Syncfusion Angular PDF Viewer SDK.

## Configuration

The viewer uses the following properties:

| Property | Sample value | Purpose |
| --- | --- | --- |
| `signatureFitMode` | `Default`, `Stretch` | Configures how a signature fits within its signature field. |
| `initialFitMode` | `Default`, `Stretch` | Configures how initials fit within their initial field. |

```ts
public signfitMode = 'Default';
public initialfitMode = 'Stretch';
```

Bind the properties to the PDF Viewer:

```html
<ejs-pdfviewer
  id="pdfViewer"
  [documentPath]="documentPath"
  [resourceUrl]="resourcesUrl"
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
  (signatureDialogTabChange)="onSignatureDialogTabChange($event)"
  style="height: 640px; display: block">
</ejs-pdfviewer>
```

## Signature dialog events

| Event | When it occurs | Example use |
| --- | --- | --- |
| `signatureDialogCreated` | Dialog is created | Inspect dialog creation |
| `signatureDialogBeforeOpen` | Before dialog opens | Cancel opening |
| `signatureDialogAfterOpen` | After dialog opens | Log or inspect opened dialog |
| `signatureDialogBeforeClose` | Before dialog closes | Cancel closing |
| `signatureDialogAfterClose` | After dialog closes | Log dialog closure |
| `signatureDialogCreateButtonClick` | Create button is clicked | Cancel the create action |
| `signatureDialogCancelButtonClick` | Cancel button is clicked | Cancel the button's default action |
| `signatureDialogClearButtonClick` | Clear button is clicked | Cancel the clear action |
| `signatureDialogTabChange` | Dialog tab is changing | Inspect previous/current tabs or cancel the change |

### Event handler examples

The following examples log event arguments. **Uncomment `args.cancel = true` only when you want to prevent the corresponding cancellable action.**

```ts
public onSignatureDialogCreated(args: any): void {
  console.log('signatureDialogCreated:', args);
}

public onSignatureDialogBeforeOpen(args: any): void {
  console.log('signatureDialogBeforeOpen:', args);
  // args.cancel = true; // Prevent the dialog from opening.
}

public onSignatureDialogAfterOpen(args: any): void {
  console.log('signatureDialogAfterOpen:', args);
}

public onSignatureDialogBeforeClose(args: any): void {
  console.log('signatureDialogBeforeClose:', args);
  // args.cancel = true; // Prevent the dialog from closing.
}

public onSignatureDialogAfterClose(args: any): void {
  console.log('signatureDialogAfterClose:', args);
}

public onSignatureDialogCreateButtonClick(args: any): void {
  console.log('signatureDialogCreateButtonClick:', args);
  // args.cancel = true; // Prevent the create action.
}

public onSignatureDialogCancelButtonClick(args: any): void {
  console.log('signatureDialogCancelButtonClick:', args);
  // args.cancel = true; // Prevent the Cancel button's default action.
}

public onSignatureDialogClearButtonClick(args: any): void {
  console.log('signatureDialogClearButtonClick:', args);
  // args.cancel = true; // Prevent the clear action.
}

public onSignatureDialogTabChange(args: any): void {
  console.log('signatureDialogTabChange:', args);
  console.log('Previous Tab:', args.previousTab);
  console.log('Current Tab:', args.currentTab);
  // args.cancel = true; // Prevent the tab change.
}
```

### Example: `signatureDialogBeforeOpen` event arguments

The following values are taken from a sample event payload. Field identifiers and element references vary by document and session.

```ts
{
  cancel: false,
  dialogType: 'SignatureField',
  element: /* HTML element: div#pdfViewer_signature_window.e-pv-signature-window */,
  fieldId: 'VE4id', // Field ID
  fieldName: 'Signature1',
  name: 'signatureDialogBeforeOpen', // Event name
  pageNumber: 1 // Page containing the field
}
```

| Argument | Example | Description |
| --- | --- | --- |
| `cancel` | `false` | Set to `true` on a cancellable event to prevent its associated action. |
| `dialogType` | `SignatureField` | Type of dialog being opened. |
| `element` | `div#pdfViewer_signature_window` | Reference to the dialog's HTML element. |
| `fieldId` | `VE4id` | Identifier of the associated field. |
| `fieldName` | `Signature1` | Name of the associated field. |
| `name` | `signatureDialogBeforeOpen` | Name of the triggered event. |
| `pageNumber` | `1` | Page containing the associated field. |

Other events may expose different arguments. For example, the tab-change handler accesses `previousTab` and `currentTab`. Inspect each event's logged `args` object rather than assuming every event has the same payload.

### Cancel an operation

To stop the signature dialog from opening, set `args.cancel = true` in the **before-open** handler:

```ts
public onSignatureDialogBeforeOpen(args: any): void {
  args.cancel = true;
}
```

Similarly, you can uncomment `args.cancel = true` in the relevant **before-close**, **create**, **cancel-button**, **clear-button**, or **tab-change** handler to test cancellation of that particular operation. The flag is **not a global setting**: it affects only the action associated with the event where it is assigned. Leave the flag unset or `false` for normal behavior.

## Steps to Run the Angular Sample

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code or your preferred IDE.
3. Open a terminal in the project folder and install dependencies:

   ```bash
   npm install
   ```

4. Start the Angular application:

   ```bash
   ng serve
   ```

5. Open the application in a browser at `http://localhost:4200` (or the URL displayed by Angular CLI).

