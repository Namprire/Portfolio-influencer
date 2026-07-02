const subject = "Collaboration proposal for Nam Pham";
const body = `Hi Nam,

We would like to discuss a potential collaboration.

Brand:
Product:
Campaign goal:
Desired deliverables:
Usage requirements:
Timeline:
Budget:

Best,
`;

export function buildCollaborationMailto(email: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
