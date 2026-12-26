import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultCampaigns,activeCampaignIndex} from './campaigns.js';
test('New Year is the default campaign',()=>assert.equal(defaultCampaigns[0].name,'New Year'));
test('campaign is selected within inclusive dates',()=>{
 const campaigns=[{name:'Default'},{start:'2027-01-10',end:'2027-01-16'}];
 assert.equal(activeCampaignIndex(campaigns,new Date(2027,0,10)),1);
 assert.equal(activeCampaignIndex(campaigns,new Date(2027,0,16)),1);
 assert.equal(activeCampaignIndex(campaigns,new Date(2027,0,17)),0);
});
