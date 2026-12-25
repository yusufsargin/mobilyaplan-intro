import assert from 'node:assert/strict';
import { test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PricingSection } from '../components/PricingSection';
import { LanguageProvider } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';

for (const locale of ['tr', 'en'] as const) {
  test(`${locale} pricing plans match Paddle Standart and Premium names and TRY amounts`, () => {
    const pricing = translations[locale].pricing;
    assert.equal(pricing.plans.standard.name, 'Standart');
    assert.equal(pricing.plans.standard.monthlyPrice, 600);
    assert.equal(pricing.plans.standard.annualPrice, 5000);
    assert.equal(pricing.plans.standard.currency, '₺');

    assert.equal(pricing.plans.cnc.name, 'Premium');
    assert.equal(pricing.plans.cnc.monthlyPrice, 2000);
    assert.equal(pricing.plans.cnc.annualPrice, 20000);
    assert.equal(pricing.plans.cnc.currency, '₺');

    const faqTrial = translations[locale].faq.items.find((item) => item.category === 'fiyat');
    assert.ok(faqTrial);
    assert.match(faqTrial.a, /Standart/);
    assert.match(faqTrial.a, /Premium/);
    assert.doesNotMatch(faqTrial.a, /CNC Post/);
  });

  test(`${locale} PricingSection renders both monthly and annual prices and tax note on initial load`, () => {
    const html = renderToStaticMarkup(
      React.createElement(LanguageProvider, {
        initialLanguage: locale,
        children: React.createElement(PricingSection, { onOpenTrialModal: () => {} }),
      }),
    );

    assert.match(html, />Standart</);
    assert.match(html, />Premium</);
    assert.match(html, /600 ₺/);
    assert.match(html, locale === 'tr' ? /5\.000 ₺/ : /5,000 ₺/);
    assert.match(html, locale === 'tr' ? /2\.000 ₺/ : /2,000 ₺/);
    assert.match(html, locale === 'tr' ? /20\.000 ₺/ : /20,000 ₺/);
    assert.match(html, new RegExp(translations[locale].pricing.taxNote.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  });
}
