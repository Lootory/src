import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Vote, 
  Clock, 
  Users, 
  CheckCircle,
  XCircle,
  TrendingUp,
  Calendar,
  Gamepad2,
  Coins
} from 'lucide-react';

import { activeProposals, completedProposals, userVotingStats, governanceStats } from '../data/votingData';
import { getProposalIcon, getStatusColor } from '../utils/votingUtils';

export function Voting() {
  const [votedProposals, setVotedProposals] = useState<Set<number>>(new Set());

  const handleVote = (proposalId: number, vote: 'yes' | 'no') => {
    setVotedProposals(prev => new Set(prev).add(proposalId));
    // In a real app, this would make an API call
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-600 bg-clip-text text-transparent">
          LTRY Governance
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Use your LTRY tokens to vote on new game listings and cryptocurrency integrations. 
          Help shape the future of LOOTORY's trading ecosystem.
        </p>
      </div>

      {/* Governance Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{governanceStats.gamesListed}</div>
            <p className="text-xs text-muted-foreground">Games Listed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{governanceStats.currenciesSupported}</div>
            <p className="text-xs text-muted-foreground">Currencies Supported</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{governanceStats.totalVoters.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total Voters</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{governanceStats.avgParticipation}%</div>
            <p className="text-xs text-muted-foreground">Avg Participation</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{userVotingStats.totalVotingPower.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Your Voting Power</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">+{userVotingStats.rewardsEarned}</div>
            <p className="text-xs text-muted-foreground">LTRY Earned</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="active">Active Proposals ({activeProposals.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedProposals.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeProposals.map((proposal) => {
            const Icon = getProposalIcon(proposal.type);
            const yesPercentage = (proposal.yesVotes / proposal.totalVotes) * 100;
            const noPercentage = (proposal.noVotes / proposal.totalVotes) * 100;
            const progressPercentage = (proposal.totalVotes / proposal.minVotes) * 100;
            const hasVoted = votedProposals.has(proposal.id);

            return (
              <Card key={proposal.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`text-2xl w-12 h-12 rounded-lg flex items-center justify-center ${
                        proposal.type === 'Game Listing' 
                          ? 'bg-gradient-to-br from-blue-500 to-cyan-600' 
                          : 'bg-gradient-to-br from-green-500 to-emerald-600'
                      }`}>
                        {proposal.icon}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <Badge variant={proposal.type === 'Game Listing' ? 'default' : 'secondary'}>
                            {proposal.type === 'Game Listing' ? (
                              <><Gamepad2 className="w-3 h-3 mr-1" /> Game Listing</>
                            ) : (
                              <><Coins className="w-3 h-3 mr-1" /> Cryptocurrency</>
                            )}
                          </Badge>
                          <Badge className={getStatusColor(proposal.status)}>
                            {proposal.status}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg">{proposal.title}</CardTitle>
                        {proposal.game && (
                          <p className="text-sm text-blue-600 font-medium">🎮 {proposal.game}</p>
                        )}
                        {proposal.currency && (
                          <p className="text-sm text-green-600 font-medium">💰 {proposal.currency}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{proposal.timeLeft} left</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{proposal.description}</p>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="text-xs">
                          {proposal.proposer.substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <span>Proposed by {proposal.proposer}</span>
                    </div>
                    <span className="text-muted-foreground">
                      Voting Power: {proposal.votingPower.toLocaleString()}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Voting Progress</span>
                      <span>{proposal.totalVotes.toLocaleString()} / {proposal.minVotes.toLocaleString()} votes</span>
                    </div>
                    <Progress value={Math.min(progressPercentage, 100)} className="h-2" />

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-green-600 font-medium">✓ Yes</span>
                          <span className="font-medium">{yesPercentage.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-red-100 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${yesPercentage}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {proposal.yesVotes.toLocaleString()} votes
                        </p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-red-600 font-medium">✗ No</span>
                          <span className="font-medium">{noPercentage.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-green-100 rounded-full h-2">
                          <div 
                            className="bg-red-500 h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${noPercentage}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {proposal.noVotes.toLocaleString()} votes
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    {hasVoted ? (
                      <div className="flex items-center space-x-2 text-green-600 bg-green-50 p-3 rounded-lg flex-1 justify-center">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Vote recorded - Thank you!</span>
                      </div>
                    ) : (
                      <>
                        <Button 
                          className="flex-1 bg-green-600 hover:bg-green-700"
                          onClick={() => handleVote(proposal.id, 'yes')}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Vote Yes
                        </Button>
                        <Button 
                          variant="outline" 
                          className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                          onClick={() => handleVote(proposal.id, 'no')}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Vote No
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedProposals.map((proposal) => {
            const Icon = getProposalIcon(proposal.type);
            const yesPercentage = (proposal.yesVotes / proposal.totalVotes) * 100;

            return (
              <Card key={proposal.id} className="opacity-75">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`text-2xl w-12 h-12 rounded-lg flex items-center justify-center ${
                        proposal.result === 'passed' 
                          ? 'bg-gradient-to-br from-green-500 to-emerald-600' 
                          : 'bg-gradient-to-br from-gray-400 to-gray-600'
                      }`}>
                        {proposal.icon}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <Badge variant={proposal.type === 'Game Listing' ? 'default' : 'secondary'}>
                            {proposal.type === 'Game Listing' ? (
                              <><Gamepad2 className="w-3 h-3 mr-1" /> Game Listing</>
                            ) : (
                              <><Coins className="w-3 h-3 mr-1" /> Cryptocurrency</>
                            )}
                          </Badge>
                          <Badge className={getStatusColor(proposal.result)}>
                            {proposal.result}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg">{proposal.title}</CardTitle>
                        {proposal.game && (
                          <p className="text-sm text-blue-600 font-medium">🎮 {proposal.game}</p>
                        )}
                        {proposal.currency && (
                          <p className="text-sm text-green-600 font-medium">💰 {proposal.currency}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{proposal.completedDate}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">{proposal.description}</p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-green-600 font-medium">✓ Yes</span>
                        <span className="font-medium">{yesPercentage.toFixed(1)}%</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {proposal.yesVotes.toLocaleString()} votes
                      </p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-red-600 font-medium">✗ No</span>
                        <span className="font-medium">{(100 - yesPercentage).toFixed(1)}%</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {proposal.noVotes.toLocaleString()} votes
                      </p>
                    </div>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    Total votes: {proposal.totalVotes.toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>
      </Tabs>

      {/* How Voting Works */}
      <Card>
        <CardHeader>
          <CardTitle>LTRY Governance System</CardTitle>
          <CardDescription>How LTRY token holders shape LOOTORY's ecosystem</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Gamepad2 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold">Game Listing Proposals</h4>
                  <p className="text-sm text-muted-foreground">
                    Vote on which new games to add to the LOOTORY marketplace
                  </p>
                </div>
              </div>
              <div className="pl-13 text-sm text-muted-foreground">
                • Includes game items, skins, and in-game currencies<br/>
                • Community-driven game selection process<br/>
                • Requires minimum 15,000 votes to pass
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Coins className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold">Cryptocurrency Integration</h4>
                  <p className="text-sm text-muted-foreground">
                    Vote on which cryptocurrencies to support for trading
                  </p>
                </div>
              </div>
              <div className="pl-13 text-sm text-muted-foreground">
                • Add new payment methods and trading pairs<br/>
                • Support for different blockchain networks<br/>
                • Lower fees and faster transactions
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="space-y-2">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <Vote className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-semibold">Your Voting Power</h4>
                <p className="text-sm text-muted-foreground">
                  Based on LTRY holdings and staking duration. Longer stakes = more power.
                </p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="font-semibold">Community Driven</h4>
                <p className="text-sm text-muted-foreground">
                  Any LTRY holder can submit proposals for new games or cryptocurrency support.
                </p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-semibold">Earn Rewards</h4>
                <p className="text-sm text-muted-foreground">
                  Active voters earn LTRY rewards. The more you participate, the more you earn.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}