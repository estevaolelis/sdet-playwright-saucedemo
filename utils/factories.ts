import { faker } from "@faker-js/faker/locale/pt_BR";
import type { BuyerInfo } from "../pages/CheckoutPage";

export function buildBuyer(overrides: Partial<BuyerInfo> = {}): BuyerInfo {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode("#####-###"),
    ...overrides,
  };
}
