import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rulesText = fs.readFileSync(
  path.resolve(process.cwd(), 'firestore.rules'),
  'utf8'
);
const blueprintData = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8')
);

test('firestore.rules enforces default deny and owner-only verified writes', () => {
  assert.ok(rulesText.includes("rules_version = '2';"));
  assert.ok(rulesText.includes('allow read, write: if false;'));
  assert.ok(rulesText.includes('request.auth.token.email_verified == true'));
  assert.ok(rulesText.includes('allow list: if false;'));
  assert.ok(rulesText.includes('existing().ownerId == request.auth.uid'));
});

test('firestore.rules validates schema constraints, parent existence, and timestamps', () => {
  assert.ok(rulesText.includes('hasActiveParentUser(userId)'));
  assert.ok(rulesText.includes('function isValidUserProfile('));
  assert.ok(rulesText.includes('function isValidPeeSimulation('));
  assert.ok(rulesText.includes('affectedKeys().hasOnly('));
  assert.ok(rulesText.includes('incoming().createdAt == request.time'));
  assert.ok(rulesText.includes('incoming().updatedAt == request.time'));
  assert.ok(rulesText.includes('incoming().ownerId == existing().ownerId'));
  assert.ok(rulesText.includes('supports.size() <= 4'));
});

test('firestore.rules aligns with firebase-blueprint.json paths and field bounds', () => {
  assert.deepEqual(Object.keys(blueprintData.firestore), [
    '/users/{userId}',
    '/users/{userId}/peeSimulations/{simulationId}',
  ]);

  const titleBounds = blueprintData.entities.PeeSimulation.properties.title;
  const nameBounds = blueprintData.entities.UserProfile.properties.displayName;
  assert.ok(rulesText.includes(`data.title.size() >= ${titleBounds.minLength}`));
  assert.ok(rulesText.includes(`data.title.size() <= ${titleBounds.maxLength}`));
  assert.ok(
    rulesText.includes(`data.displayName.size() <= ${nameBounds.maxLength}`)
  );
});
