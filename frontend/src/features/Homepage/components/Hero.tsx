import { Link } from '@tanstack/react-router'
import { Button } from '@/shared/components/ui/button'
import { ArrowRight, Shield, Zap, BarChart3 } from 'lucide-react'

export function Hero() {
    return (
        <section className="relative min-h-screen pt-24 pb-16">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

            <div className="relative mx-auto max-w-7xl px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div className="flex flex-col gap-8">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-[1.1]">
                            Track Your{' '}
                            <span className="text-primary">Savings</span>
                        </h1>

                        <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                            Keep track of your savings in a user-friendly app.
                            Watch your savings grow and achieve your financial
                            goals.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="gap-2" asChild>
                                <Link to="/register">
                                    Register
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>
                            <Button variant="outline" size="lg">
                                <Link to="/">Demo</Link>
                            </Button>
                        </div>

                        <div className="flex items-center gap-8 pt-4">
                            <div className="flex items-center gap-2">
                                <Shield className="h-5 w-5 text-primary" />
                                <span className="text-sm text-muted-foreground">
                                    Secure & Private
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Zap className="h-5 w-5 text-primary" />
                                <span className="text-sm text-muted-foreground">
                                    Easy to Use
                                </span>
                            </div>
                            <div className="hidden sm:flex items-center gap-2">
                                <BarChart3 className="h-5 w-5 text-primary" />
                                <span className="text-sm text-muted-foreground">
                                    Track Growth
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/5 rounded-3xl blur-3xl" />
                        <div className="relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 shadow-2xl">
                            <div style={{ width: '100%', height: '400px' }}>
                                Chart Image
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
