export class Profile {
	constructor(
		public readonly id: string,
		public firstName: string,
		public lastName: string,
	) {}

	public get fullName(): string {
		return `${this.firstName} ${this.lastName}`.trim();
	}
}
