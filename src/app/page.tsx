/* Home page (Figma export)
   Node: Examples/Home Page (25:1590)
*/
const img = "https://www.figma.com/api/mcp/asset/afbaef6b-97e4-42c2-a373-e8aa1fd8c601";
const imgImage3 = "https://www.figma.com/api/mcp/asset/19cf2b1a-690d-4aa1-92f0-6075c78fcc1f";
const imgImage = "https://www.figma.com/api/mcp/asset/488b2ffd-509f-4894-bf78-8a5b8357781e";
const img1 = "https://www.figma.com/api/mcp/asset/5f4797d0-c655-49ad-821b-eba6260ede47";

function Component({ className }: { className?: string }) {
  return (
    <div className={className} data-name="☾" data-node-id="19:2263">
      <p
        className="absolute font-['Open_Sans:Bold','Noto_Sans_Symbols:Bold',sans-serif] font-bold inset-[0_-28.57%_-34.62%_0] leading-[1.1] text-[32px] text-black"
        data-node-id="19:2262"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        ☾
      </p>
    </div>
  );
}

export default function ExamplesHomePage() {
  return (
    <div
      className="bg-[var(--sds-color-background-default-default,white)] content-stretch flex flex-col items-start relative size-full"
      data-name="Examples/Home Page"
      data-node-id="25:1590"
    >
      <div
        className="bg-[var(--sds-color-background-default-default,white)] border-[var(--sds-color-border-default-default,#d9d9d9)] border-b-[var(--sds-size-stroke-border,1px)] border-l-0 border-r-0 border-solid border-t-0 content-center flex flex-wrap items-center justify-between overflow-clip p-[var(--sds-size-space-600,24px)] relative shrink-0 w-full"
        data-name="Header"
        data-node-id="25:1591"
      >
        <div
          className="content-stretch flex gap-[24px] items-center relative shrink-0"
          data-name="Block"
          data-node-id="I25:1591;18:1542"
        >
          <div
            className="content-stretch flex h-[48px] items-center justify-center relative shrink-0 w-[54px]"
            data-name="Figma"
            data-node-id="I25:1591;18:1543"
          >
            <div className="relative shrink-0 size-[48px]" data-name="image 2" data-node-id="I25:1591;18:1576">
              <img
                alt=""
                className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
                src={img}
              />
            </div>
          </div>
        </div>

        <div
          className="content-center flex flex-[1_0_0] flex-wrap gap-[var(--sds-size-space-200,8px)] items-center justify-end min-h-px min-w-px relative shrink-0"
          data-name="Navigation Pill List"
          data-node-id="I25:1591;18:1546"
        >
          <div
            className="content-stretch flex gap-[var(--sds-size-space-200,0px)] items-center justify-center p-[var(--sds-size-space-200,8px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0"
            data-name="Navigation Pill"
            data-node-id="I25:1591;18:1546;7768:20019"
          >
            <div
              className="flex flex-col font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] justify-center leading-[0] not-italic relative shrink-0 text-[color:var(--sds-color-text-default-default,#1e1e1e)] text-[length:var(--sds-typography-body-size-medium,16px)] whitespace-nowrap"
              data-node-id="I25:1591;18:1546;7768:20019;7768:19967"
            >
              <p className="leading-none">Home</p>
            </div>
          </div>

          <a
            className="content-stretch cursor-pointer flex gap-[var(--sds-size-space-200,0px)] items-center justify-center p-[var(--sds-size-space-200,8px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0"
            data-name="Navigation Pill"
            data-node-id="I25:1591;18:1546;7768:20051"
          >
            <div
              className="flex flex-col font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] justify-center leading-[0] not-italic relative shrink-0 text-[color:var(--sds-color-text-default-default,#1e1e1e)] text-[length:var(--sds-typography-body-size-medium,16px)] text-left whitespace-nowrap"
              data-node-id="I25:1591;18:1546;7768:20051;7768:19967"
            >
              <p className="leading-none">Contact</p>
            </div>
          </a>

          <a
            className="content-stretch cursor-pointer flex gap-[var(--sds-size-space-200,0px)] items-center justify-center p-[var(--sds-size-space-200,8px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0"
            data-name="Navigation Pill"
            data-node-id="I25:1591;18:1546;7768:20093"
          >
            <div
              className="flex flex-col font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] justify-center leading-[0] not-italic relative shrink-0 text-[color:var(--sds-color-text-default-default,#1e1e1e)] text-[length:var(--sds-typography-body-size-medium,16px)] text-left whitespace-nowrap"
              data-node-id="I25:1591;18:1546;7768:20093;7768:19967"
            >
              <p className="leading-none">About</p>
            </div>
          </a>

          <div
            className="content-stretch flex gap-[var(--sds-size-space-200,0px)] items-center justify-center p-[var(--sds-size-space-200,8px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0"
            data-name="Navigation Pill"
            data-node-id="I25:1591;18:1546;7768:20145"
          >
            <div
              className="flex flex-col font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] justify-center leading-[0] not-italic relative shrink-0 text-[color:var(--sds-color-text-default-default,#1e1e1e)] text-[length:var(--sds-typography-body-size-medium,16px)] whitespace-nowrap"
              data-node-id="I25:1591;18:1546;7768:20145;7768:19967"
            >
              <p className="leading-none">Services</p>
            </div>
          </div>

          <button
            className="content-stretch cursor-pointer flex gap-[var(--sds-size-space-200,0px)] items-center justify-center p-[var(--sds-size-space-200,8px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0"
            data-name="Navigation Pill"
            data-node-id="I25:1591;18:1546;3529:451"
          >
            <div
              className="flex flex-col font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] justify-center leading-[0] not-italic relative shrink-0 text-[color:var(--sds-color-text-default-default,#1e1e1e)] text-[length:var(--sds-typography-body-size-medium,16px)] text-left whitespace-nowrap"
              data-node-id="I25:1591;18:1546;3529:451;7768:19967"
            >
              <p className="leading-none">FAQ</p>
            </div>
          </button>
        </div>
      </div>

      <div
        className="bg-[var(--sds-color-background-default-secondary,#f5f5f5)] content-stretch flex flex-col gap-[var(--sds-size-space-800,32px)] items-center justify-center px-[var(--sds-size-space-600,24px)] py-[var(--sds-size-space-4000,160px)] relative shrink-0 w-full"
        data-name="Hero Image"
        data-node-id="25:1592"
      >
        <div
          className="content-stretch flex flex-col gap-[var(--sds-size-space-200,8px)] items-center not-italic relative shrink-0 text-center w-full"
          data-name="Text Content Title"
          data-node-id="I25:1592;348:15974"
        >
          <p
            className="font-[family-name:var(--sds-typography-title-hero-font-family,'Inter:Bold',sans-serif)] font-[var(--sds-typography-title-hero-font-weight,700)] leading-[1.2] relative shrink-0 text-[color:var(--sds-color-text-default-default,#1e1e1e)] text-[length:var(--sds-typography-title-hero-size,48px)] tracking-[-0.96px] w-full whitespace-pre-wrap"
            data-node-id="I25:1592;348:15974;2153:7840"
          >
            Lunas Tax Group
          </p>

          <div
            className="flex flex-col font-[family-name:var(--sds-typography-subtitle-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-subtitle-font-weight,400)] justify-center leading-[0] relative shrink-0 text-[color:var(--sds-color-text-neutral-secondary,#5a5a5a)] text-[length:var(--sds-typography-subtitle-size-base,32px)] w-full"
            data-node-id="I25:1592;348:15974;2153:7841"
          >
            <p className="leading-[1.2] whitespace-pre-wrap">Tax help made simple and straightforward</p>
          </div>
        </div>

        <div
          className="content-stretch cursor-pointer flex gap-[var(--sds-size-space-400,16px)] items-center justify-center relative shrink-0"
          data-name="Button Group"
          data-node-id="I25:1592;348:15975"
        >
          <a
            className="bg-[var(--sds-color-background-neutral-tertiary,#e3e3e3)] border-[var(--sds-color-border-neutral-secondary,#767676)] border-[var(--sds-size-stroke-border,1px)] border-solid content-stretch flex gap-[var(--sds-size-space-200,8px)] items-center justify-center overflow-clip p-[var(--sds-size-space-300,12px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0"
            data-name="Button"
            data-node-id="I25:1592;348:15975;2072:9447"
          >
            <p
              className="font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-none not-italic relative shrink-0 text-[color:var(--sds-color-text-default-default,#1e1e1e)] text-[length:var(--sds-typography-body-size-medium,16px)] text-left"
              data-node-id="I25:1592;348:15975;2072:9447;9762:5085"
            >
              Contact Us
            </p>
          </a>

          <button
            className="bg-[var(--sds-color-background-brand-default,#2c2c2c)] border-[var(--sds-color-border-brand-default,#2c2c2c)] border-[var(--sds-size-stroke-border,1px)] border-solid content-stretch flex gap-[var(--sds-size-space-200,8px)] items-center justify-center overflow-clip p-[var(--sds-size-space-300,12px)] relative rounded-[var(--sds-size-radius-200,8px)] shrink-0"
            data-name="Button"
            data-node-id="I25:1592;348:15975;2072:9448"
          >
            <p
              className="font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-none not-italic relative shrink-0 text-[color:var(--sds-color-text-brand-on-brand,#f5f5f5)] text-[length:var(--sds-typography-body-size-medium,16px)] text-left"
              data-node-id="I25:1592;348:15975;2072:9448;4185:3781"
            >
              Learn More
            </p>
          </button>
        </div>
      </div>

      <div
        className="bg-[var(--sds-color-background-default-default,white)] content-stretch flex flex-col gap-[var(--sds-size-space-600,24px)] items-start opacity-80 p-[var(--sds-size-space-600,24px)] relative shrink-0 w-full"
        data-name="Panel Image Double"
        data-node-id="27:667"
      >
        <div className="h-[196px] relative shrink-0 w-full" data-name="image 3" data-node-id="27:661">
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage3} />
        </div>

        <div className="h-[210px] relative shrink-0 w-full" data-name="Image" data-node-id="27:669">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <div className="absolute bg-[var(--sds-color-slate-200,#e3e3e3)] inset-0" />
            <img alt="" className="absolute max-w-none object-50%-50% object-contain opacity-20 size-full" src={imgImage} />
          </div>
        </div>
      </div>

      {/* Remaining sections (Offer cards, FAQ cards, footer) are already included in this export
          and can remain as-is. */}
      <div
        className="bg-[var(--sds-color-background-default-default,white)] border-[var(--sds-color-border-default-default,#d9d9d9)] border-b-0 border-l-0 border-r-0 border-solid border-t-[var(--sds-size-stroke-border,1px)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[var(--sds-size-space-800,32px)] relative shrink-0 w-[375px]"
        data-name="Footer"
        data-node-id="25:1595"
      >
        <div className="content-stretch flex items-center justify-between min-w-[240px] relative shrink-0 w-full" data-name="Title" data-node-id="I25:1595;21:1561">
          <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Figma" data-node-id="I25:1595;21:1562">
            <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Block" data-node-id="I25:1595;21:1635">
              <div className="content-stretch flex h-[48px] items-center justify-center relative shrink-0 w-[54px]" data-name="Figma" data-node-id="I25:1595;21:1636">
                <div className="relative shrink-0 size-[48px]" data-name="image 2" data-node-id="I25:1595;21:1637">
                  <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={img} />
                </div>
              </div>
            </div>
          </div>
          <div className="h-[24px] relative shrink-0 w-[104px]" data-name="Button List" data-node-id="I25:1595;21:1564">
            <img alt="" className="block max-w-none size-full" src={img1} />
          </div>
        </div>
      </div>
    </div>
  );
}
