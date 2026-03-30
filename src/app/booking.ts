import { Customerinterface } from "./customer";
import { Service } from "./customer-service/service.model";

export interface Bookinginterface {
    bookingID : string;
    customer : Customerinterface;
    service : Service;
    date : string;
}
