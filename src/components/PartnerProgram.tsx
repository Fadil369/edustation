import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Progress } from './ui/progress'
import { 
  Handshake,
  Users,
  TrendUp,
  CurrencyDollar,
  Trophy,
  ChartLine,
  Gift,
  Certificate
} from '@phosphor-icons/react'

interface PartnerTier {
  id: string
  name: string
  description: string
  commissionRate: number
  benefits: string[]
  requirements: {
    referrals: number
    revenue: number
  }
}

interface Partner {
  id: string
  name: string
  tier: string
  joined: number
  totalReferrals: number
  activeReferrals: number
  totalRevenue: number
  totalCommission: number
  monthlyCommission: number
}

export default function PartnerProgram() {
  const [currentPartner] = useKV<Partner>('partnerData', {
    id: 'partner-1',
    name: 'Demo Partner',
    tier: 'silver',
    joined: Date.now() - 180 * 24 * 60 * 60 * 1000,
    totalReferrals: 12,
    activeReferrals: 8,
    totalRevenue: 4850,
    totalCommission: 728,
    monthlyCommission: 156
  })

  const partnerTiers: PartnerTier[] = [
    {
      id: 'bronze',
      name: 'Bronze Partner',
      description: 'Entry level partner with basic benefits',
      commissionRate: 15,
      benefits: [
        '15% commission on referrals',
        'Partner portal access',
        'Marketing materials',
        'Email support',
        'Quarterly payouts'
      ],
      requirements: {
        referrals: 0,
        revenue: 0
      }
    },
    {
      id: 'silver',
      name: 'Silver Partner',
      description: 'Growing partner with enhanced benefits',
      commissionRate: 20,
      benefits: [
        '20% commission on referrals',
        'Partner portal access',
        'Marketing materials',
        'Priority email support',
        'Monthly payouts',
        'Co-marketing opportunities',
        'Partner badge'
      ],
      requirements: {
        referrals: 5,
        revenue: 2000
      }
    },
    {
      id: 'gold',
      name: 'Gold Partner',
      description: 'Established partner with premium benefits',
      commissionRate: 25,
      benefits: [
        '25% commission on referrals',
        'Partner portal access',
        'Premium marketing materials',
        'Priority support with dedicated contact',
        'Monthly payouts',
        'Co-marketing opportunities',
        'Featured partner listing',
        'Early access to new features',
        'Quarterly business reviews'
      ],
      requirements: {
        referrals: 15,
        revenue: 5000
      }
    },
    {
      id: 'platinum',
      name: 'Platinum Partner',
      description: 'Elite partner with exclusive benefits',
      commissionRate: 30,
      benefits: [
        '30% commission on referrals',
        'Partner portal access',
        'Custom marketing materials',
        'Dedicated account manager',
        'Weekly payouts',
        'Joint marketing campaigns',
        'Featured partner spotlight',
        'Beta access to all features',
        'Monthly business reviews',
        'Speaking opportunities at events',
        'Custom referral tools'
      ],
      requirements: {
        referrals: 30,
        revenue: 15000
      }
    }
  ]

  const currentTierData = partnerTiers.find(t => t.id === currentPartner?.tier) || partnerTiers[0]
  const nextTierData = partnerTiers[partnerTiers.findIndex(t => t.id === currentPartner?.tier) + 1]

  const referralProgress = nextTierData 
    ? ((currentPartner?.totalReferrals || 0) / nextTierData.requirements.referrals) * 100
    : 100

  const revenueProgress = nextTierData
    ? ((currentPartner?.totalRevenue || 0) / nextTierData.requirements.revenue) * 100
    : 100

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Partner Program</h2>
          <p className="text-muted-foreground">
            Grow your business by referring EduStation
          </p>
        </div>
        <Button>
          <Handshake className="mr-2 h-4 w-4" />
          Invite Partners
        </Button>
      </div>

      {currentPartner && (
        <>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Partner Dashboard</CardTitle>
                  <CardDescription>Your performance overview</CardDescription>
                </div>
                <Badge className="text-lg px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600">
                  {currentTierData.name}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold">{currentPartner.totalReferrals}</div>
                  <div className="text-sm text-muted-foreground">Total Referrals</div>
                </div>
                <div className="text-center">
                  <TrendUp className="h-8 w-8 mx-auto mb-2 text-secondary" />
                  <div className="text-2xl font-bold">{currentPartner.activeReferrals}</div>
                  <div className="text-sm text-muted-foreground">Active Referrals</div>
                </div>
                <div className="text-center">
                  <CurrencyDollar className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <div className="text-2xl font-bold">${currentPartner.totalCommission}</div>
                  <div className="text-sm text-muted-foreground">Total Earned</div>
                </div>
                <div className="text-center">
                  <ChartLine className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                  <div className="text-2xl font-bold">${currentPartner.monthlyCommission}</div>
                  <div className="text-sm text-muted-foreground">This Month</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {nextTierData && (
            <Card>
              <CardHeader>
                <CardTitle>Progress to {nextTierData.name}</CardTitle>
                <CardDescription>
                  Keep referring to unlock more benefits and higher commissions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Referrals</span>
                    <span className="text-muted-foreground">
                      {currentPartner.totalReferrals} / {nextTierData.requirements.referrals}
                    </span>
                  </div>
                  <Progress value={Math.min(referralProgress, 100)} />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Revenue Generated</span>
                    <span className="text-muted-foreground">
                      ${currentPartner.totalRevenue} / ${nextTierData.requirements.revenue}
                    </span>
                  </div>
                  <Progress value={Math.min(revenueProgress, 100)} />
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}

      <div>
        <h3 className="text-xl font-semibold mb-4">Partner Tiers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {partnerTiers.map((tier) => {
            const isCurrentTier = currentPartner?.tier === tier.id
            const tierIndex = partnerTiers.findIndex(t => t.id === tier.id)
            const currentTierIndex = partnerTiers.findIndex(t => t.id === currentPartner?.tier)
            const isUnlocked = tierIndex <= currentTierIndex

            return (
              <Card 
                key={tier.id}
                className={`${isCurrentTier ? 'ring-2 ring-primary' : ''} ${
                  !isUnlocked ? 'opacity-60' : ''
                }`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{tier.name}</CardTitle>
                      <CardDescription>{tier.description}</CardDescription>
                    </div>
                    {isCurrentTier && (
                      <Badge variant="secondary">Current</Badge>
                    )}
                    {!isUnlocked && (
                      <Badge variant="outline">Locked</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="text-3xl font-bold text-primary">
                      {tier.commissionRate}%
                    </div>
                    <div className="text-sm text-muted-foreground">Commission Rate</div>
                  </div>

                  {tier.requirements.referrals > 0 && (
                    <div className="mb-4 p-3 bg-muted rounded-lg">
                      <div className="text-sm font-medium mb-1">Requirements:</div>
                      <div className="text-sm text-muted-foreground">
                        • {tier.requirements.referrals} referrals<br />
                        • ${tier.requirements.revenue} revenue generated
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="text-sm font-medium">Benefits:</div>
                    {tier.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm">
                        <Trophy className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>How It Works</CardTitle>
          <CardDescription>
            Start earning commissions by referring EduStation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-primary">1</span>
              </div>
              <h4 className="font-semibold mb-2">Sign Up</h4>
              <p className="text-sm text-muted-foreground">
                Join our partner program for free
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-primary">2</span>
              </div>
              <h4 className="font-semibold mb-2">Share</h4>
              <p className="text-sm text-muted-foreground">
                Use your unique link to refer schools
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-primary">3</span>
              </div>
              <h4 className="font-semibold mb-2">Track</h4>
              <p className="text-sm text-muted-foreground">
                Monitor your referrals and earnings
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-primary">4</span>
              </div>
              <h4 className="font-semibold mb-2">Earn</h4>
              <p className="text-sm text-muted-foreground">
                Receive recurring commissions
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <Gift className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h3 className="text-lg font-semibold mb-2">Ready to become a partner?</h3>
            <p className="text-muted-foreground mb-4">
              Join hundreds of partners earning recurring commissions
            </p>
            <Button size="lg">
              <Certificate className="mr-2 h-5 w-5" />
              Apply Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
