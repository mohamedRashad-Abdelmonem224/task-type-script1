import type { IFreelancer, IClient, IProject } from "./types";
import { JobStatus } from "./types";
import { Proposal } from "./proposal";

export class PlatformManager {
    private freelancers: IFreelancer[] = [];
    private clients: IClient[] = [];
    private projects: IProject[] = [];
    private proposals: Proposal[] = [];

    public static totalPlatformRevenue: number = 0;

    addFreelancer(freelancer: IFreelancer): void {
        this.freelancers.push(freelancer);
    }

    addClient(client: IClient): void {
        if (client.budget < 0) {
            throw new Error(`Runtime Error: Client ${client.name} cannot have a negative budget!`);
        }
        this.clients.push(client);
    }

    addProject(project: IProject): void {
        this.projects.push(project);
    }

    submitProposal(proposal: Proposal): void {
        const project = this.projects.find(p => p.id === proposal.projectId);
        if (!project || project.status !== JobStatus.Open) {
            throw new Error("Cannot submit proposal. Project is not open.");
        }
        this.proposals.push(proposal);
        console.log(`Proposal submitted successfully by Freelancer ID: ${proposal.freelancerId}`);
    }

    assignProject(projectId: string, freelancerId: string): void {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) throw new Error("Project not found.");
        
        project.assignedFreelancerId = freelancerId;
        project.status = JobStatus.InProgress;
        console.log(`Project "${project.title}" is now In Progress by Freelancer ID: ${freelancerId}`);
    }

    completeProject(projectId: string): void {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) throw new Error("Project not found.");
        if (project.status !== JobStatus.InProgress) throw new Error("Project is not in progress.");

        project.status = JobStatus.Completed;
        
        const commission = project.budget * 0.10;
        PlatformManager.totalPlatformRevenue += commission;

        console.log(`Project "${project.title}" completed! Platform earned 10% commission: $${commission}`);
    }

    getProjects() { return this.projects; }
    getFreelancers() { return this.freelancers; }
}