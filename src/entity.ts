import {
  Entity,
  PrimaryKey,
  Property,
} from "@mikro-orm/decorators/legacy";

@Entity({ tableName: "row" })
export class Row {
  @PrimaryKey({ type: "number" })
  id!: number;

  @Property({ type: "boolean", default: true })
  flag!: boolean;
}
