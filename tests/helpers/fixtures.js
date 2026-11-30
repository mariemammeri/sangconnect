import { prisma } from "./database.js";

export async function createTestUser(overrides = {}) {
    return prisma.user.create({
        data: {
            name: "Utilisateur Test",
            email: `user-${Date.now()}-${Math.random()}@sangconnect.tn`,
            password: "hashedpassword",
            role: "AGENT_CENTRE",
            ...overrides
        }
    });
}

export async function createTestDonor(overrides = {}) {
    return prisma.donor.create({
        data: {
            name: "Donneur Test",
            email: `donor-${Date.now()}-${Math.random()}@sangconnect.tn`,
            bloodType: "O+",
            ...overrides
        }
    });
}