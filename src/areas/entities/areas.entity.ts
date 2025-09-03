import { Customer } from "../../customers/entities/customer.entity";
import { DeliveryPartner } from "../../delivery-partners/enitities/delivery-partners.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Area {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;   // e.g., "Downtown Sector 5"

    @OneToMany(() => Customer, (customer) => customer.area)
    customers: Customer[];

    @OneToMany(() => DeliveryPartner, (partner) => partner.area)
    deliveryPartners: DeliveryPartner[];
}
