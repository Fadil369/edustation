import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { 
  Check,
  X,
  CurrencyDollar,
  Users,
  Sparkle,
  Crown
} from '@phosphor-icons/react'

interface PricingFeature {
  name: string
  included: boolean
  limit?: string
}

interface PricingTier {
  id: string
  name: string
  description: string
  price: number
  billingPeriod: 'monthly' | 'yearly'
  icon: string
  popular?: boolean
  features: PricingFeature[]
}

export default function PricingTiers() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')
  const [currentTier, setCurrentTier] = useKV<string>('subscriptionTier', 'free')

  const pricingTiers: PricingTier[] = [
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for trying out EduStation',
      price: 0,
      billingPeriod: 'monthly',
      icon: 'Users',
      features: [
        { name: 'Up to 3 courses', included: true },
        { name: 'Up to 50 students', included: true },
        { name: 'Basic assignments', included: true },
        { name: 'Grade management', included: true },
        { name: 'Announcements', included: true },
        { name: 'Content library (limited)', included: true, limit: '10 items' },
        { name: 'AI features', included: false },
        { name: 'External integrations', included: false },
        { name: 'Custom branding', included: false },
        { name: 'Priority support', included: false },
        { name: 'Advanced analytics', included: false }
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      description: 'For growing schools and institutions',
      price: billingPeriod === 'monthly' ? 49 : 470,
      billingPeriod: billingPeriod,
      icon: 'Sparkle',
      popular: true,
      features: [
        { name: 'Unlimited courses', included: true },
        { name: 'Up to 500 students', included: true },
        { name: 'Advanced assignments', included: true },
        { name: 'Grade management', included: true },
        { name: 'Announcements', included: true },
        { name: 'Content library', included: true, limit: 'Unlimited' },
        { name: 'AI features', included: true, limit: '1,000 uses/month' },
        { name: 'External integrations', included: true, limit: '5 integrations' },
        { name: 'Custom branding', included: true },
        { name: 'Priority support', included: true },
        { name: 'Advanced analytics', included: false },
        { name: 'API access', included: false }
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'For large organizations with advanced needs',
      price: billingPeriod === 'monthly' ? 199 : 1990,
      billingPeriod: billingPeriod,
      icon: 'Crown',
      features: [
        { name: 'Unlimited courses', included: true },
        { name: 'Unlimited students', included: true },
        { name: 'Advanced assignments', included: true },
        { name: 'Grade management', included: true },
        { name: 'Announcements', included: true },
        { name: 'Content library', included: true, limit: 'Unlimited' },
        { name: 'AI features', included: true, limit: 'Unlimited' },
        { name: 'External integrations', included: true, limit: 'Unlimited' },
        { name: 'Custom branding', included: true },
        { name: 'Priority support', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'API access', included: true },
        { name: 'Multi-tenancy', included: true },
        { name: 'Dedicated account manager', included: true },
        { name: 'Custom development', included: true },
        { name: 'SLA guarantee', included: true }
      ]
    }
  ]

  const getIcon = (iconName: string) => {
    const icons = {
      Users: <Users className="h-8 w-8" />,
      Sparkle: <Sparkle className="h-8 w-8" />,
      Crown: <Crown className="h-8 w-8" />
    }
    return icons[iconName as keyof typeof icons] || <Users className="h-8 w-8" />
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight">Pricing Plans</h2>
        <p className="text-muted-foreground mt-2">
          Choose the perfect plan for your educational institution
        </p>
      </div>

      <div className="flex justify-center gap-2">
        <Button
          variant={billingPeriod === 'monthly' ? 'default' : 'outline'}
          onClick={() => setBillingPeriod('monthly')}
        >
          Monthly
        </Button>
        <Button
          variant={billingPeriod === 'yearly' ? 'default' : 'outline'}
          onClick={() => setBillingPeriod('yearly')}
        >
          Yearly
          <Badge variant="secondary" className="ml-2">Save 20%</Badge>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pricingTiers.map((tier) => (
          <Card 
            key={tier.id}
            className={`relative ${tier.popular ? 'ring-2 ring-primary shadow-lg' : ''}`}
          >
            {tier.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
              </div>
            )}
            <CardHeader className="text-center pb-8">
              <div className="flex justify-center mb-4 text-primary">
                {getIcon(tier.icon)}
              </div>
              <CardTitle className="text-2xl">{tier.name}</CardTitle>
              <CardDescription>{tier.description}</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">${tier.price}</span>
                {tier.price > 0 && (
                  <span className="text-muted-foreground">
                    /{billingPeriod === 'monthly' ? 'month' : 'year'}
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-6">
                {tier.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    {feature.included ? (
                      <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <span className={feature.included ? '' : 'text-muted-foreground'}>
                        {feature.name}
                      </span>
                      {feature.limit && (
                        <span className="text-xs text-muted-foreground ml-1">
                          ({feature.limit})
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <Button 
                className="w-full"
                variant={tier.id === currentTier ? 'outline' : tier.popular ? 'default' : 'secondary'}
                disabled={tier.id === currentTier}
              >
                {tier.id === currentTier ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Current Plan
                  </>
                ) : tier.price === 0 ? (
                  'Get Started'
                ) : (
                  'Upgrade Now'
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Enterprise Add-ons</CardTitle>
          <CardDescription>
            Additional features available for Enterprise customers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <div className="font-medium">White Label Solution</div>
                <div className="text-sm text-muted-foreground">
                  Complete customization with your branding
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <div className="font-medium">Custom Domain</div>
                <div className="text-sm text-muted-foreground">
                  Use your own domain name
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <div className="font-medium">SSO Integration</div>
                <div className="text-sm text-muted-foreground">
                  Single sign-on with SAML/OAuth
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <div className="font-medium">Data Migration</div>
                <div className="text-sm text-muted-foreground">
                  Import data from existing systems
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <div className="font-medium">Training & Onboarding</div>
                <div className="text-sm text-muted-foreground">
                  Comprehensive training for your team
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <div className="font-medium">99.9% Uptime SLA</div>
                <div className="text-sm text-muted-foreground">
                  Guaranteed availability
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">Need a custom plan?</h3>
            <p className="text-muted-foreground mb-4">
              Contact our sales team to discuss your specific requirements
            </p>
            <Button>
              <CurrencyDollar className="mr-2 h-4 w-4" />
              Contact Sales
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
