export enum FabricTypes {
	COTTON = 'cotton',
	POLYESTER = 'polyester',
	WOOL = 'wool',
	SILK = 'silk',
	LINEN = 'linen',
	NYLON = 'nylon',
}

export type FabricType = (typeof FabricTypes)[keyof typeof FabricTypes];

export const fabricToPrice: Record<FabricType, number> = {
	[FabricTypes.COTTON]: 7,
	[FabricTypes.POLYESTER]: 5,
	[FabricTypes.WOOL]: 10.5,
	[FabricTypes.SILK]: 15.6,
	[FabricTypes.LINEN]: 7.8,
	[FabricTypes.NYLON]: 5.7,
} as const;
