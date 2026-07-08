import { PlatformManager } from "./platformManager";
import { FilterEngine } from "./filterEngine";
import type { IFreelancer, IClient, IProject } from "./types";
import { JobStatus } from "./types";
import { Proposal } from "./proposal";

const platform = new PlatformManager();

try {
    const client1: IClient = { id: "c1", name: "Ahmed", email: "ahmed@test.com", budget: 1000 };
    platform.addClient(client1);

    const free1: IFreelancer = { id: "f1", name: "Omar", email: "omar@test.com", skills: ["TypeScript", "NodeJS"], hourlyRate: 50 };
    const free2: IFreelancer = { id: "f2", name: "Sara", email: "sara@test.com", skills: ["React", "UI/UX"], hourlyRate: 40 };
    platform.addFreelancer(free1);
    platform.addFreelancer(free2);

    const proj1: IProject = { id: "p1", title: "E-Commerce Backend", description: "Build APIs", budget: 500, clientId: "c1", status: JobStatus.Open };
    platform.addProject(proj1);

    const prop1 = new Proposal("prop1", "p1", "f1", 450);
    platform.submitProposal(prop1);

    platform.assignProject("p1", "f1");
    platform.completeProject("p1");

    console.log(`\n💰 Total Platform Revenue: $${PlatformManager.totalPlatformRevenue}`);

    console.log("\n--- Testing Filter Engine ---");
    const projectFilter = new FilterEngine<IProject>();
    const allProjects = platform.getProjects();
    
    const completedProjects = projectFilter.filterByProperty(allProjects, "status", JobStatus.Completed);
    console.log("Completed Projects:", completedProjects);

} catch (error: any) {
    console.error(error.message);
}