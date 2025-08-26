import { TransferType } from "../types/index";

export type RootStackParamList = {
    Home: undefined;
    PaymentScreen: { transferType: TransferType };
  };