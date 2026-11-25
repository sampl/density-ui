import { Avatar, Text, View } from "density-ui/react";

// Self-contained sample company marks keep these examples available offline.
const orbitLogo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="18" fill="none" stroke="#4f8cff" stroke-width="6"/><circle cx="32" cy="32" r="5" fill="#4f8cff"/></svg>',
)}`;
const northstarLogo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 8 38 26 56 32 38 38 32 56 26 38 8 32 26 26Z" fill="#4f8cff"/></svg>',
)}`;

export default function AvatarLogoExample() {
  return (
    <View align="center" gap="lg" orientation="horizontal" padding={false} wrap>
      <View align="center" gap="xs" padding={false}>
        <Avatar alt="Orbit logo" fallback="O" src={orbitLogo} size="3xl" />
        <Text>Orbit</Text>
      </View>
      <View align="center" gap="xs" padding={false}>
        <Avatar
          alt="Northstar logo"
          fallback="N"
          src={northstarLogo}
          size="3xl"
        />
        <Text>Northstar</Text>
      </View>
    </View>
  );
}
