export const startUpNationServiceIds = [
  "pachet-start-up-nation",
  "inscriere-curs-antreprenoriat",
  "infiintare-firma-sun"
] as const;

type StartUpNationService = typeof startUpNationServiceIds[number];

export const startUpNationPrices = { courseRegistration: 250, companyFormation: 350 } as const;
export const startUpNationPackagePrice = startUpNationPrices.courseRegistration + startUpNationPrices.companyFormation;
const vatRate = process.env.NEXT_PUBLIC_START_UP_NATION_VAT_RATE?.trim() ?? "21";
const validVatRate = /^[1-9]\d?(?:\.\d{1,2})?$/.test(vatRate);
const vatMoney = new Intl.NumberFormat("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function formatStartUpNationVat(totalPrice: number) {
  if (!validVatRate) return undefined;
  const rate = Number(vatRate);
  const tax = vatMoney.format(totalPrice * rate / (100 + rate));
  return `inclusiv ${tax} lei TVA (${vatRate.replace(".", ",")}%)`;
}

export const startUpNationPriceBreakdown = validVatRate ? [
  `Asistență la înscriere ${startUpNationPrices.courseRegistration} lei, ${formatStartUpNationVat(startUpNationPrices.courseRegistration)}`,
  `Asistență la înființare ${startUpNationPrices.companyFormation} lei, ${formatStartUpNationVat(startUpNationPrices.companyFormation)}`
].join(" · ") : undefined;

const services: Record<StartUpNationService, { label: string; optionLabel: string; description: string; message: string; price: number }> = {
  "pachet-start-up-nation": {
    label: "Pachet Start-Up Nation: asistență pentru înscriere și înființare",
    optionLabel: "Pachet SUN: curs + firmă",
    price: startUpNationPackagePrice,
    description: "Asistență pentru înscrierea la cursul de antreprenoriat și pentru înființarea firmei în parcursul Start-Up Nation.",
    message: "Aș dori o ofertă pentru pachetul Start-Up Nation de asistență la înscrierea la cursul de antreprenoriat și la înființarea firmei."
  },
  "inscriere-curs-antreprenoriat": {
    label: "Asistență înscriere curs antreprenoriat Start-Up Nation",
    optionLabel: "SUN: înscriere la curs",
    price: startUpNationPrices.courseRegistration,
    description: "Sprijin pentru pregătirea și înscrierea la cursul de antreprenoriat din cadrul Start-Up Nation.",
    message: "Aș dori o ofertă pentru asistență la înscrierea la cursul de antreprenoriat Start-Up Nation."
  },
  "infiintare-firma-sun": {
    label: "Înființare firmă pentru Start-Up Nation",
    optionLabel: "SUN: înființare firmă",
    price: startUpNationPrices.companyFormation,
    description: "Asistență pentru formalitățile de înființare a firmei în parcursul Start-Up Nation.",
    message: "Aș dori o ofertă pentru asistență la înființarea firmei în cadrul Start-Up Nation."
  }
};

export const startUpNationPackageHref = "/contact?service=pachet-start-up-nation#formular-contact";
export const startUpNationPackageEvent = "ce:start-up-nation-package";

export function getStartUpNationService(service: string) {
  return startUpNationServiceIds.includes(service as StartUpNationService)
    ? services[service as StartUpNationService]
    : undefined;
}

export const startUpNationServiceOptions = startUpNationServiceIds.map((id) => [id, services[id].optionLabel] as const);
