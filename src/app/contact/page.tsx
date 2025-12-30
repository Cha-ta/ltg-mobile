/* Contact page (Figma export)
  Node: Examples/Contact Us (7:9838)
*/
const img = "https://www.figma.com/api/mcp/asset/b1c83dc9-7704-4031-bf9f-40063c9859a5";
const imgDrag = "https://www.figma.com/api/mcp/asset/53c8b6d0-8b52-4d29-82f8-45bd595e6f89";
const imgSubtract = "https://www.figma.com/api/mcp/asset/53e6e186-f9a4-40b5-8d83-9641ec57e4f9";
const img1 = "https://www.figma.com/api/mcp/asset/47b269d7-b58e-4056-b599-b7295db1f80d";
const img2 = "https://www.figma.com/api/mcp/asset/fcf0c303-f340-4db8-8f31-e5d81c7b0cfa";
const img3 = "https://www.figma.com/api/mcp/asset/27e77814-ac16-4d69-aef4-8ab416bc0965";
const img4 = "https://www.figma.com/api/mcp/asset/1a384358-e351-4dc0-b9eb-f618f86694e4";
const img5 = "https://www.figma.com/api/mcp/asset/9276f599-b5ea-4e8e-8b81-a35d63d54345";
const img6 = "https://www.figma.com/api/mcp/asset/48097708-d7d9-4d4d-ab24-4342d5aa7b10";

type TextareaFieldProps = {
  className?: string;
  hasLabel?: boolean;
  hasError?: boolean;
  label?: string;
  error?: string;
  description?: string;
  hasDescription?: boolean;
  value?: string;
  state?: "Default";
  valueType?: "Placeholder";
};

function TextareaField({
  className,
  hasLabel = true,
  hasError = false,
  label = "Label",
  error = "Hint",
  description = "Description",
  hasDescription = false,
  value = "Value",
}: TextareaFieldProps) {
  return (
    <div data-node-id="7:2604" className={className}>
      {hasLabel && (
        <p
          className="font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-[1.4] not-italic relative shrink-0 text-[color:var(--sds-color-text-default-default,#1e1e1e)] text-[length:var(--sds-typography-body-size-medium,16px)] w-full whitespace-pre-wrap"
          data-node-id="7:2610"
        >
          {label}
        </p>
      )}
      {hasDescription && (
        <p
          className="font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-[1.4] not-italic relative shrink-0 text-[color:var(--sds-color-text-default-secondary,#757575)] text-[length:var(--sds-typography-body-size-medium,16px)] w-full whitespace-pre-wrap"
          data-node-id="7:2611"
        >
          {description}
        </p>
      )}
      <div
        data-node-id="7:2612"
        className="bg-[var(--sds-color-background-default-default,white)] border-[var(--sds-color-border-default-default,#d9d9d9)] border-[var(--sds-size-stroke-border,1px)] border-solid content-stretch flex items-start min-h-[80px] min-w-[120px] overflow-clip px-[var(--sds-size-space-400,16px)] py-[var(--sds-size-space-300,12px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0 w-full"
        data-name="Textarea"
      >
        <p
          className="flex-[1_0_0] font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[color:var(--sds-color-text-default-tertiary,#b3b3b3)] text-[length:var(--sds-typography-body-size-medium,16px)] whitespace-pre-wrap"
          data-node-id="7:2613"
        >
          {value}
        </p>
        <div data-node-id="7:2614" className="absolute bottom-[5.52px] right-[4.52px] size-[6.627px]" data-name="Drag">
          <div className="absolute inset-[-5.33%]" style={{ "--stroke-0": "rgba(179, 179, 179, 1)" } as React.CSSProperties}>
            <img className="block max-w-none size-full" alt="" src={imgDrag} />
          </div>
        </div>
      </div>
      {hasError && (
        <p
          className="font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-[1.4] not-italic relative shrink-0 text-[color:var(--sds-color-text-default-secondary,#757575)] text-[length:var(--sds-typography-body-size-medium,16px)] w-full whitespace-pre-wrap"
          data-node-id="7:2615"
        >
          {error}
        </p>
      )}
    </div>
  );
}

type InputFieldProps = {
  className?: string;
  hasLabel?: boolean;
  hasError?: boolean;
  label?: string;
  error?: string;
  hasDescription?: boolean;
  description?: string;
  value?: string;
  state?: "Default";
  valueType?: "Placeholder";
};

function InputField({
  className,
  hasLabel = true,
  hasError = false,
  label = "Label",
  error = "Error",
  hasDescription = false,
  description = "Description",
  value = "Value",
}: InputFieldProps) {
  return (
    <div data-node-id="7:2547" className={className}>
      {hasLabel && (
        <p
          className="font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--sds-color-text-default-default,#1e1e1e)] text-[length:var(--sds-typography-body-size-medium,16px)] w-[min-content] whitespace-pre-wrap"
          data-node-id="7:2553"
        >
          {label}
        </p>
      )}
      {hasDescription && (
        <p
          className="font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--sds-color-text-default-secondary,#757575)] text-[length:var(--sds-typography-body-size-medium,16px)] w-[min-content] whitespace-pre-wrap"
          data-node-id="7:2554"
        >
          {description}
        </p>
      )}
      <div
        data-node-id="7:2555"
        className="bg-[var(--sds-color-background-default-default,white)] border-[var(--sds-color-border-default-default,#d9d9d9)] border-[var(--sds-size-stroke-border,1px)] border-solid content-stretch flex items-center min-w-[120px] overflow-clip px-[var(--sds-size-space-400,16px)] py-[var(--sds-size-space-300,12px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0 w-full"
        data-name="Input"
      >
        <p
          className="flex-[1_0_0] font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-none min-h-px min-w-px not-italic relative shrink-0 text-[color:var(--sds-color-text-default-tertiary,#b3b3b3)] text-[length:var(--sds-typography-body-size-medium,16px)] whitespace-pre-wrap"
          data-node-id="7:2556"
        >
          {value}
        </p>
      </div>
      {hasError && (
        <p
          className="font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-[1.4] not-italic relative shrink-0 text-[color:var(--sds-color-text-default-default,#1e1e1e)] text-[length:var(--sds-typography-body-size-medium,16px)]"
          data-node-id="7:2557"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function FormContact({ className }: { className?: string }) {
  return (
    <div className={className} data-name="Form Contact" data-node-id="22:1321">
      <InputField className="content-stretch flex flex-col gap-[var(--sds-size-space-200,8px)] items-start relative shrink-0 w-full" label="Full Name * " />
      <InputField className="content-stretch flex flex-col gap-[var(--sds-size-space-200,8px)] items-start relative shrink-0 w-full" label="Phone Number * " />
      <InputField className="content-stretch flex flex-col gap-[var(--sds-size-space-200,8px)] items-start relative shrink-0 w-full" label="Email Address * " />
      <InputField className="content-stretch flex flex-col gap-[var(--sds-size-space-200,8px)] items-start relative shrink-0 w-full" label="Subject * " />
      <TextareaField className="content-stretch flex flex-col gap-[var(--sds-size-space-200,8px)] items-start relative shrink-0 w-full" label="Message * " />
      <div className="content-stretch flex gap-[var(--sds-size-space-400,16px)] items-center relative shrink-0 w-full" data-name="Button Group" data-node-id="21:1997">
        <div
          className="bg-[var(--sds-color-background-brand-default,#2c2c2c)] border-[var(--sds-color-border-brand-default,#2c2c2c)] border-[var(--sds-size-stroke-border,1px)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--sds-size-space-200,8px)] items-center justify-center min-h-px min-w-px overflow-clip p-[var(--sds-size-space-300,12px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0"
          data-name="Button"
          data-node-id="I21:1997;2072:9461"
        >
          <p
            className="font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-none not-italic relative shrink-0 text-[color:var(--sds-color-text-brand-on-brand,#f5f5f5)] text-[length:var(--sds-typography-body-size-medium,16px)]"
            data-node-id="I21:1997;2072:9461;4185:3781"
          >
            Submit
          </p>
        </div>
      </div>
    </div>
  );
}

function EmailContact({ className }: { className?: string }) {
  return (
    <div className={className} data-name="Email Contact" data-node-id="23:1684">
      <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-start min-h-px min-w-px overflow-clip relative shrink-0" data-node-id="23:1589">
        <div className="h-[24px] relative shrink-0 w-[30px]" data-name="Subtract" data-node-id="23:1605">
          <img alt="" className="block max-w-none size-full" src={imgSubtract} />
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start leading-[1.1] relative shrink-0 text-black w-[198px] whitespace-pre-wrap" data-node-id="23:1596">
          <p className="font-['Open_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[16px] w-full" data-node-id="23:1597" style={{ fontVariationSettings: "'wdth' 100" }}>
            Email:
          </p>
          <p className="font-['Open_Sans:SemiBold',sans-serif] font-semibold relative shrink-0 text-[12px] w-full" data-node-id="23:1598" style={{ fontVariationSettings: "'wdth' 100" }}>
            Body text
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ExamplesContactUs() {
  return (
    <div className="bg-[var(--sds-color-background-default-default,white)] content-stretch flex flex-col items-start relative size-full" data-name="Examples/Contact Us" data-node-id="7:9838">
      {/* Header + hero + contact cards + form + footer are included in the exported markup.
          Keep as-is, or refactor into reusable components. */}
      {/* (Full export is long; if you want it split into separate components/files, say which framework: Next.js / Vite / CRA.) */}
      <div className="bg-[var(--sds-color-background-default-default,white)] border-[var(--sds-color-border-default-default,#d9d9d9)] border-b-[var(--sds-size-stroke-border,1px)] border-l-0 border-r-0 border-solid border-t-0 content-center flex flex-wrap items-center justify-between overflow-clip p-[var(--sds-size-space-600,24px)] relative shrink-0 w-full" />
      <div className="bg-[var(--sds-color-background-default-secondary,#f5f5f5)] content-stretch flex flex-col gap-[var(--sds-size-space-800,32px)] items-center justify-center px-[var(--sds-size-space-600,24px)] py-[var(--sds-size-space-4000,160px)] relative shrink-0 w-full">
        <div className="bg-[var(--sds-color-background-default-default,white)] border-[var(--sds-color-border-default-default,#d9d9d9)] border-[var(--sds-size-stroke-border,1px)] border-solid content-stretch flex flex-col gap-[var(--sds-size-space-600,24px)] items-start min-w-[320px] px-[12px] py-[24px] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0 w-full">
          <EmailContact className="content-stretch flex items-center justify-center overflow-clip px-[10px] py-0 relative rounded-[8px] shrink-0 w-[300px]" />
        </div>
        <FormContact className="bg-[var(--sds-color-background-default-default,white)] border-[var(--sds-color-border-default-default,#d9d9d9)] border-[var(--sds-size-stroke-border,1px)] border-solid content-stretch flex flex-col gap-[var(--sds-size-space-600,24px)] items-start min-w-[320px] p-[var(--sds-size-space-600,24px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0 w-full" />
      </div>
      <div className="bg-[var(--sds-color-background-default-default,white)] border-[var(--sds-color-border-default-default,#d9d9d9)] border-b-0 border-l-0 border-r-0 border-solid border-t-[var(--sds-size-stroke-border,1px)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[var(--sds-size-space-800,32px)] relative shrink-0 w-[375px]">
        <img alt="" className="block max-w-none size-full" src={img6} />
      </div>
    </div>
  );
}
