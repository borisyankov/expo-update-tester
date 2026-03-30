import * as Updates from 'expo-updates';
import { Platform, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

function StatusDot({ active }: { active: boolean }) {
  return (
    <ThemedView
      style={[styles.statusDot, { backgroundColor: active ? '#34C759' : '#8E8E93' }]}
    />
  );
}

export default function HomeScreen() {
  const {
    currentlyRunning,
    availableUpdate,
    downloadedUpdate,
    isChecking,
    isDownloading,
    isUpdateAvailable,
    isUpdatePending,
    checkError,
    downloadError,
    lastCheckForUpdateTimeSinceRestart,
  } = Updates.useUpdates();

  async function handleCheck() {
    await Updates.checkForUpdateAsync();
  }

  async function handleDownload() {
    await Updates.fetchUpdateAsync();
  }

  async function handleReload() {
    await Updates.reloadAsync();
  }

  const buttonDisabled = isChecking || isDownloading;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ThemedText type="subtitle" style={styles.heading}>
            Update Tester
          </ThemedText>

          <ThemedText type="code" style={styles.sectionLabel}>
            currently running
          </ThemedText>
          <ThemedView type="backgroundElement" style={styles.card}>
            <HintRow title="channel" hint={<ThemedText type="code">{currentlyRunning.channel ?? '—'}</ThemedText>} />
            <HintRow title="update ID" hint={<ThemedText type="code">{currentlyRunning.updateId ?? 'embedded'}</ThemedText>} />
            <HintRow title="runtime version" hint={<ThemedText type="code">{currentlyRunning.runtimeVersion ?? '—'}</ThemedText>} />
            <HintRow title="is embedded" hint={<ThemedText type="code">{String(currentlyRunning.isEmbeddedLaunch)}</ThemedText>} />
            <HintRow title="emergency launch" hint={<ThemedText type="code">{String(currentlyRunning.isEmergencyLaunch)}</ThemedText>} />
          </ThemedView>

          <ThemedText type="code" style={styles.sectionLabel}>
            update status
          </ThemedText>
          <ThemedView type="backgroundElement" style={styles.card}>
            <HintRow
              title="checking"
              hint={
                <ThemedView style={styles.statusRow}>
                  <StatusDot active={isChecking} />
                  <ThemedText type="code">{isChecking ? 'yes' : 'no'}</ThemedText>
                </ThemedView>
              }
            />
            <HintRow
              title="downloading"
              hint={
                <ThemedView style={styles.statusRow}>
                  <StatusDot active={isDownloading} />
                  <ThemedText type="code">{isDownloading ? 'yes' : 'no'}</ThemedText>
                </ThemedView>
              }
            />
            <HintRow
              title="update available"
              hint={
                <ThemedView style={styles.statusRow}>
                  <StatusDot active={isUpdateAvailable} />
                  <ThemedText type="code">{isUpdateAvailable ? 'yes' : 'no'}</ThemedText>
                </ThemedView>
              }
            />
            <HintRow
              title="update pending"
              hint={
                <ThemedView style={styles.statusRow}>
                  <StatusDot active={isUpdatePending} />
                  <ThemedText type="code">{isUpdatePending ? 'yes' : 'no'}</ThemedText>
                </ThemedView>
              }
            />
            {lastCheckForUpdateTimeSinceRestart && (
              <HintRow
                title="last checked"
                hint={
                  <ThemedText type="code">
                    {lastCheckForUpdateTimeSinceRestart.toLocaleTimeString()}
                  </ThemedText>
                }
              />
            )}
          </ThemedView>

          {availableUpdate && (
            <>
              <ThemedText type="code" style={styles.sectionLabel}>
                available update
              </ThemedText>
              <ThemedView type="backgroundElement" style={styles.card}>
                <HintRow title="update ID" hint={<ThemedText type="code">{availableUpdate.updateId}</ThemedText>} />
                <HintRow
                  title="created at"
                  hint={<ThemedText type="code">{availableUpdate.createdAt.toLocaleDateString()}</ThemedText>}
                />
              </ThemedView>
            </>
          )}

          {downloadedUpdate && (
            <>
              <ThemedText type="code" style={styles.sectionLabel}>
                downloaded update
              </ThemedText>
              <ThemedView type="backgroundElement" style={styles.card}>
                <HintRow title="update ID" hint={<ThemedText type="code">{downloadedUpdate.updateId}</ThemedText>} />
                <HintRow
                  title="created at"
                  hint={<ThemedText type="code">{downloadedUpdate.createdAt.toLocaleDateString()}</ThemedText>}
                />
              </ThemedView>
            </>
          )}

          {(checkError || downloadError) && (
            <>
              <ThemedText type="code" style={styles.sectionLabel}>
                errors
              </ThemedText>
              <ThemedView type="backgroundElement" style={styles.card}>
                {checkError && (
                  <HintRow title="check error" hint={<ThemedText type="code">{checkError.message}</ThemedText>} />
                )}
                {downloadError && (
                  <HintRow title="download error" hint={<ThemedText type="code">{downloadError.message}</ThemedText>} />
                )}
              </ThemedView>
            </>
          )}

          <ThemedView style={styles.actions}>
            <TouchableOpacity
              style={[styles.button, buttonDisabled && styles.buttonDisabled]}
              onPress={handleCheck}
              disabled={buttonDisabled}
            >
              <ThemedText type="smallBold" style={styles.buttonText}>
                {isChecking ? 'Checking…' : 'Check for Update'}
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, (!isUpdateAvailable || buttonDisabled) && styles.buttonDisabled]}
              onPress={handleDownload}
              disabled={!isUpdateAvailable || buttonDisabled}
            >
              <ThemedText type="smallBold" style={styles.buttonText}>
                {isDownloading ? 'Downloading…' : 'Download Update'}
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.buttonReload, !isUpdatePending && styles.buttonDisabled]}
              onPress={handleReload}
              disabled={!isUpdatePending}
            >
              <ThemedText type="smallBold" style={styles.buttonText}>
                Reload App
              </ThemedText>
            </TouchableOpacity>
          </ThemedView>

          {Platform.OS !== 'web' && (
            <ThemedText type="small" themeColor="textSecondary" style={styles.note}>
              Updates are only available in production builds. In development, all state is static.
            </ThemedText>
          )}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    maxWidth: MaxContentWidth,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.four,
    gap: Spacing.two,
  },
  heading: {
    marginTop: Spacing.four,
    marginBottom: Spacing.two,
  },
  sectionLabel: {
    textTransform: 'uppercase',
    marginTop: Spacing.three,
    marginBottom: Spacing.one,
  },
  card: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  actions: {
    marginTop: Spacing.three,
    gap: Spacing.two,
  },
  button: {
    backgroundColor: '#208AEF',
    borderRadius: Spacing.three,
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  buttonReload: {
    backgroundColor: '#34C759',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: '#ffffff',
  },
  note: {
    marginTop: Spacing.three,
    textAlign: 'center',
  },
});
