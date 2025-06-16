"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import {
  Briefcase,
  MapPin,
  Mail,
  Phone,
  Building,
  Rocket,
  TrendingUp,
  Lightbulb,
  Video,
  Linkedin,
  Twitter,
  Instagram,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { getProfile } from "@/actions/profile-actions"

export default function ProfilePage() {
  const params = useParams()
  const vanityId = params.vanityId as string
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showFullBio, setShowFullBio] = useState(false)

  // Determine if this is the current user's profile
  const isOwnProfile = vanityId === "me"

  // Load profile data
  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await getProfile(vanityId)
        setProfile(data)
      } catch (error) {
        console.error("Failed to load profile:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [vanityId])

  // Function to check if contact info should be visible based on privacy settings
  const isContactVisible = (type: string) => {
    if (!profile) return false
    if (isOwnProfile) return true

    const privacy = profile.contact.privacy[type]
    if (privacy === "public") return true
    if (privacy === "connections" && profile.isConnected) return true
    return false
  }

  if (loading) {
    return (
      <div className="h-full bg-background flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="h-full bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-foreground mb-2">Profile not found</h2>
          <p className="text-muted-foreground">The profile you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  // Render different sections based on company type
  const renderCompanyTypeSection = () => {
    switch (profile.company_type) {
      case "startup":
        return (
          <div className="bg-card rounded-xl p-6 border border-border">
            <div className="flex items-center mb-4">
              <Rocket className="w-6 h-6 text-primary mr-3" />
              <h3 className="text-lg font-medium text-foreground">For Startups</h3>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Product Prototype</h4>
                <div className="rounded-lg overflow-hidden border border-border">
                  <img
                    src={profile.for_startups.product_prototype || "/placeholder.svg"}
                    alt="Product Prototype"
                    className="w-full object-cover"
                  />
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Product Video</h4>
                <a
                  href={profile.for_startups.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-primary text-sm"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Watch product demo video
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>

              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Product Description</h4>
                <p className="text-sm text-muted-foreground">{profile.for_startups.product_description}</p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Key Features</h4>
                <ul className="space-y-1">
                  {profile.for_startups.key_features.map((feature: string, index: number) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start">
                      <div className="w-1 h-1 rounded-full bg-primary mt-1.5 mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )

      case "vc":
        return (
          <div className="bg-card rounded-xl p-6 border border-border">
            <div className="flex items-center mb-4">
              <TrendingUp className="w-6 h-6 text-primary mr-3" />
              <h3 className="text-lg font-medium text-foreground">Investment Focus</h3>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Notable Highlights</h4>
                <ul className="space-y-2">
                  {profile.for_vcs.highlights.map((highlight: string, index: number) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mr-2 flex-shrink-0">
                        <span className="text-xs text-primary font-medium">{index + 1}</span>
                      </div>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-1">Check Size</h4>
                  <p className="text-sm text-muted-foreground">{profile.for_vcs.check_size}</p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-foreground mb-1">Investment Stage</h4>
                  <p className="text-sm text-muted-foreground">{profile.for_vcs.stage}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Investment Focus Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.for_vcs.investment_focus.map((area: string, index: number) => (
                    <Badge key={index} variant="secondary">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case "accelerator":
        return (
          <div className="bg-card rounded-xl p-6 border border-border">
            <div className="flex items-center mb-4">
              <Lightbulb className="w-6 h-6 text-primary mr-3" />
              <h3 className="text-lg font-medium text-foreground">Accelerator Program</h3>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Program Highlights</h4>
                <ul className="space-y-2">
                  {profile.for_accelerators.highlights.map((highlight: string, index: number) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mr-2 flex-shrink-0">
                        <span className="text-xs text-primary font-medium">{index + 1}</span>
                      </div>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Program Details</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="text-sm text-foreground">{profile.for_accelerators.program_details.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Investment</p>
                    <p className="text-sm text-foreground">{profile.for_accelerators.program_details.investment}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Batch Size</p>
                    <p className="text-sm text-foreground">{profile.for_accelerators.program_details.batch_size}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Focus Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.for_accelerators.program_details.focus_areas.map((area: string, index: number) => (
                    <Badge key={index} variant="secondary">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Mentorship Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.for_accelerators.mentorship_areas.map((area: string, index: number) => (
                    <Badge key={index} variant="outline" className="bg-primary/10 text-primary border-primary/30">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="h-full bg-background overflow-y-auto modern-scrollbar">
      {/* Header */}
      <div className="bg-card px-4 py-3 border-b border-border">
        <h1 className="text-2xl font-bold text-foreground">{isOwnProfile ? "My Profile" : "Profile"}</h1>
      </div>

      {/* Profile Content */}
      <div className="p-4 space-y-6 pb-20">
        {/* Profile Overview */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img
                src={profile.avatar || "/placeholder.svg"}
                alt={profile.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-primary/20"
              />
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-card"></div>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-foreground">{profile.name}</h2>
              <div className="flex items-center text-sm text-muted-foreground">
                <Briefcase className="w-3.5 h-3.5 mr-1" />
                <span>
                  {profile.title} at {profile.company}
                </span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground mt-1">
                <MapPin className="w-3.5 h-3.5 mr-1" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="text-lg font-medium text-foreground mb-3">About</h3>
          <p className="text-sm text-muted-foreground">
            {showFullBio ? profile.bio : `${profile.bio.substring(0, 150)}...`}
          </p>
          {profile.bio.length > 150 && (
            <button
              className="text-primary text-sm font-medium mt-2 flex items-center"
              onClick={() => setShowFullBio(!showFullBio)}
            >
              {showFullBio ? (
                <>
                  Show less <ChevronUp className="w-4 h-4 ml-1" />
                </>
              ) : (
                <>
                  Show more <ChevronDown className="w-4 h-4 ml-1" />
                </>
              )}
            </button>
          )}
        </div>

        {/* Company Information */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex items-center mb-4">
            <Building className="w-6 h-6 text-primary mr-3" />
            <h3 className="text-lg font-medium text-foreground">Company Information</h3>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-foreground">Company Name</h4>
              <p className="text-sm text-muted-foreground">{profile.company_info.name}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground">Industry</h4>
              <p className="text-sm text-muted-foreground">{profile.company_info.industry}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground">Founded</h4>
              <p className="text-sm text-muted-foreground">{profile.company_info.founded}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground">Company Size</h4>
              <p className="text-sm text-muted-foreground">{profile.company_info.size}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground">Website</h4>
              <a
                href={`https://${profile.company_info.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary flex items-center"
              >
                {profile.company_info.website}
                <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground">Description</h4>
              <p className="text-sm text-muted-foreground">{profile.company_info.description}</p>
            </div>
          </div>
        </div>

        {/* Company Type Specific Section */}
        {renderCompanyTypeSection()}

        {/* Contact Information */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="text-lg font-medium text-foreground mb-3">Contact Information</h3>
          <div className="space-y-3">
            {isContactVisible("email") && (
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-muted-foreground mr-3" />
                <a href={`mailto:${profile.contact.email}`} className="text-sm text-primary">
                  {profile.contact.email}
                </a>
              </div>
            )}

            {isContactVisible("phone") && (
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-muted-foreground mr-3" />
                <a href={`tel:${profile.contact.phone}`} className="text-sm text-primary">
                  {profile.contact.phone}
                </a>
              </div>
            )}

            {isContactVisible("linkedin") && (
              <div className="flex items-center">
                <Linkedin className="w-5 h-5 text-muted-foreground mr-3" />
                <a
                  href={`https://${profile.contact.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary"
                >
                  {profile.contact.linkedin}
                </a>
              </div>
            )}

            {isContactVisible("twitter") && (
              <div className="flex items-center">
                <Twitter className="w-5 h-5 text-muted-foreground mr-3" />
                <a
                  href={`https://${profile.contact.twitter}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary"
                >
                  {profile.contact.twitter}
                </a>
              </div>
            )}

            {profile.contact.instagram && isContactVisible("instagram") && (
              <div className="flex items-center">
                <Instagram className="w-5 h-5 text-muted-foreground mr-3" />
                <a
                  href={`https://${profile.contact.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary"
                >
                  {profile.contact.instagram}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Mutual Connections - Only show for other profiles */}
        {!isOwnProfile && profile.mutualConnections > 0 && (
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-lg font-medium text-foreground mb-3">
              Mutual Connections ({profile.mutualConnections})
            </h3>
            <div className="flex -space-x-2">
              {/* Mock mutual connection avatars */}
              {Array.from({ length: Math.min(profile.mutualConnections, 5) }).map((_, index) => (
                <img
                  key={index}
                  src={`/placeholder.svg?height=32&width=32&text=${index + 1}`}
                  alt={`Mutual connection ${index + 1}`}
                  className="w-8 h-8 rounded-full border-2 border-card object-cover"
                />
              ))}
              {profile.mutualConnections > 5 && (
                <div className="w-8 h-8 rounded-full border-2 border-card bg-secondary flex items-center justify-center">
                  <span className="text-xs font-medium text-secondary-foreground">
                    +{profile.mutualConnections - 5}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
