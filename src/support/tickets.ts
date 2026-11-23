import { NotFoundError, ValidationError } from "../shared/errors";

export type TicketCategory = "billing" | "device" | "network" | "order";
export type TicketPriority = "low" | "normal" | "high";

export interface Ticket {
  id: string;
  customerId: string;
  category: TicketCategory;
  subject: string;
  priority: TicketPriority;
  status: "open" | "closed";
}

const categories: TicketCategory[] = ["billing", "device", "network", "order"];
const tickets = new Map<string, Ticket>();
let nextId = 1;

export function resetTickets(): void {
  tickets.clear();
  nextId = 1;
}

export function priorityFor(category: TicketCategory, subject: string): TicketPriority {
  if (category === "network" && /outage|no service/i.test(subject)) return "high";
  if (category === "billing") return "normal";
  if (category === "order" && /missing|not delivered/i.test(subject)) return "high";
  return "low";
}

export function openTicket(input: {
  customerId: string;
  category: TicketCategory;
  subject: string;
}): Ticket {
  if (!input.customerId || !input.subject) {
    throw new ValidationError("customerId and subject are required");
  }
  if (!categories.includes(input.category)) {
    throw new ValidationError(`Unknown category ${input.category}`);
  }
  const ticket: Ticket = {
    id: `T-${nextId++}`,
    customerId: input.customerId,
    category: input.category,
    subject: input.subject,
    priority: priorityFor(input.category, input.subject),
    status: "open",
  };
  tickets.set(ticket.id, ticket);
  return ticket;
}

export function closeTicket(id: string): Ticket {
  const ticket = tickets.get(id);
  if (!ticket) {
    throw new NotFoundError(`Ticket ${id} not found`);
  }
  ticket.status = "closed";
  return ticket;
}

export function listTickets(): Ticket[] {
  return [...tickets.values()];
}
