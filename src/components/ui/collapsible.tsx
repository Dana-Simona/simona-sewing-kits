'use client';
import { cn } from '@/lib/utils';
import * as CollapsiblePrimitive from '@radix-ui/react-collapsible';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const Collapsible = CollapsiblePrimitive.Root;
const CollapsibleTriggerDefault = CollapsiblePrimitive.CollapsibleTrigger;
const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent;

interface CollapsibleTriggerProps
	extends React.ComponentPropsWithoutRef<typeof CollapsibleTriggerDefault> {
	children: React.ReactNode;
	className?: string;
}

const CollapsibleTrigger = ({
	children,
	className = '',
	...props
}: CollapsibleTriggerProps) => {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<CollapsibleTriggerDefault
			className={cn(
				'flex items-center justify-between w-full',
				className
			)}
			{...props}
			onClick={() => setIsOpen((prev) => !prev)}
		>
			<span>{children}</span>
			<ChevronDown
				className={cn(
					'h-4 w-4 transition-transform duration-200',
					isOpen && 'rotate-180'
				)}
			/>
		</CollapsibleTriggerDefault>
	);
};

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
