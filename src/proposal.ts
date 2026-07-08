export class Proposal {
    public readonly id: string;
    public readonly projectId: string;
    public readonly freelancerId: string;
    public readonly bidAmount: number;

    constructor(id: string, projectId: string, freelancerId: string, bidAmount: number) {
        this.id = id;
        this.projectId = projectId;
        this.freelancerId = freelancerId;
        this.bidAmount = bidAmount;
    }
}