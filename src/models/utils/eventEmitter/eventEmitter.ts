// src/utils/EventEmitter.ts
type EventHandler<T = any> = (data?: T) => void;

export class EventEmitter<T extends Record<string, any>> {
	private events: { [K in keyof T]?: EventHandler<T[K]>[] } = {};

	on<K extends keyof T>(event: K, handler: EventHandler<T[K]>): void {
		if (!this.events[event]) this.events[event] = [];
		this.events[event]!.push(handler);
	}

	off<K extends keyof T>(event: K, handler: EventHandler<T[K]>): void {
		if (!this.events[event]) return;
		this.events[event] = this.events[event]!.filter((h) => h !== handler);
	}

	emit<K extends keyof T>(event: K, data?: T[K]): void {
		this.events[event]?.forEach((handler) => handler(data));
	}
}
