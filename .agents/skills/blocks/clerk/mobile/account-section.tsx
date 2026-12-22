import { useAuth, useUser } from "@clerk/expo";
import { useState } from "react";
import { Alert } from "react-native";

import { ListGroup, ListRow, Text } from "@/components/ui";

export function AccountSection({ deleteData }: { deleteData: () => Promise<unknown> }) {
  const { signOut } = useAuth();
  const { user } = useUser();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string>();

  const deleteAccount = async () => {
    setDeleting(true);
    setError(undefined);
    try {
      await deleteData();
      await user?.delete();
    } catch {
      setError("Your account was not deleted. Check your connection and try again.");
    } finally {
      setDeleting(false);
    }
  };

  const confirm = () =>
    Alert.alert("Delete account?", "Everything in your account is deleted. This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => void deleteAccount() }
    ]);

  return (
    <>
      <ListGroup>
        <ListRow title="Email" value={user?.primaryEmailAddress?.emailAddress} />
        <ListRow title="Sign out" onPress={() => void signOut()} />
        <ListRow
          title={deleting ? "Deleting account" : "Delete account"}
          tone="destructive"
          onPress={deleting ? undefined : confirm}
        />
      </ListGroup>
      {error ? <Text tone="destructive">{error}</Text> : null}
    </>
  );
}
