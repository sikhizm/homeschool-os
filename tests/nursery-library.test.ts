import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { isNurseryStage, nurseryCollections, nurseryPdfUrl } from '../src/lib/library/nursery';

test('Nursery aliases show the collection without matching other school grades', () => {
  for (const stage of ['Nursery', ' nursery ', 'Preschool / Nursery']) {
    assert.ok(isNurseryStage(stage), stage);
  }
  for (const stage of ['Early Years', 'LKG', 'UKG', 'Class 1', 'Class 4']) {
    assert.equal(isNurseryStage(stage), false, stage);
  }
});

test('each Nursery card has a unique ID and packaged PDF and cover', () => {
  const resources = nurseryCollections.flatMap(group => group.resources);
  assert.equal(new Set(resources.map(resource => resource.id)).size, resources.length);
  for (const resource of resources) {
    const pdf = readFileSync(`public${nurseryPdfUrl(resource.id)}`);
    const cover = readFileSync(`public/nursery/${resource.id}.webp`);
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', resource.id);
    assert.equal(cover.subarray(8, 12).toString(), 'WEBP', resource.id);
  }
});
